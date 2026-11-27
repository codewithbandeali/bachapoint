<?php
/**
 * Plugin Name: Bacha Pointe Storefront
 * Description: Newsletter signups from the storefront (shop.bachapointe.com). Subscribers are listed under Tools > Newsletter subscribers.
 * Version: 1.1.0
 * Author: Bacha Pointe
 *
 * Must-use plugin (wp-content/mu-plugins). Source of truth: the storefront repo,
 * wordpress/mu-plugins/bachapointe-storefront.php.
 *
 * The storefront's server calls POST /wp-json/bachapointe/v1/newsletter with its WordPress
 * application password, so the endpoint is not open to the public (no spam/abuse surface);
 * the storefront itself validates and rate-limits visitor input.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

final class BP_Storefront_Newsletter {
	const OPTION = 'bp_newsletter_subscribers';
	const MAX    = 100000;

	public static function init() {
		add_action( 'rest_api_init', array( __CLASS__, 'routes' ) );
		add_action( 'admin_menu', array( __CLASS__, 'admin_menu' ) );
		add_action( 'admin_post_bp_newsletter_csv', array( __CLASS__, 'download_csv' ) );
	}

	public static function routes() {
		register_rest_route( 'bachapointe/v1', '/newsletter', array(
			'methods'             => 'POST',
			'callback'            => array( __CLASS__, 'subscribe' ),
			'permission_callback' => function () {
				return current_user_can( 'manage_woocommerce' );
			},
			'args'                => array(
				'email'  => array( 'required' => true, 'type' => 'string' ),
				'source' => array( 'required' => false, 'type' => 'string' ),
			),
		) );
	}

	private static function all() {
		$list = get_option( self::OPTION, array() );
		return is_array( $list ) ? $list : array();
	}

	public static function subscribe( WP_REST_Request $request ) {
		$email = strtolower( trim( (string) $request->get_param( 'email' ) ) );
		$email = sanitize_email( substr( $email, 0, 120 ) );
		if ( ! is_email( $email ) ) {
			return new WP_REST_Response( array( 'ok' => false, 'error' => 'invalid_email' ), 422 );
		}
		$source = sanitize_text_field( substr( (string) $request->get_param( 'source' ), 0, 60 ) );

		$list = self::all();
		$new  = ! isset( $list[ $email ] );
		if ( $new ) {
			if ( count( $list ) >= self::MAX ) {
				return new WP_REST_Response( array( 'ok' => false, 'error' => 'list_full' ), 507 );
			}
			$list[ $email ] = array( 'date' => gmdate( 'c' ), 'source' => $source ?: 'storefront' );
			update_option( self::OPTION, $list, false );
		}
		return new WP_REST_Response( array( 'ok' => true, 'new' => $new, 'count' => count( $list ) ), 200 );
	}

	// ---- Admin: Tools > Newsletter subscribers --------------------------------------------

	public static function admin_menu() {
		add_management_page( 'Newsletter subscribers', 'Newsletter subscribers', 'manage_woocommerce', 'bp-newsletter', array( __CLASS__, 'render' ) );
	}

	public static function render() {
		if ( ! current_user_can( 'manage_woocommerce' ) ) {
			return;
		}
		$list = self::all();
		uasort( $list, function ( $a, $b ) {
			return strcmp( $b['date'] ?? '', $a['date'] ?? '' );
		} );
		$csv = wp_nonce_url( admin_url( 'admin-post.php?action=bp_newsletter_csv' ), 'bp_newsletter_csv' );
		echo '<div class="wrap"><h1>Newsletter subscribers</h1>';
		echo '<p>' . esc_html( sprintf( '%d subscribers from the storefront signup form.', count( $list ) ) ) . ' <a class="button button-primary" href="' . esc_url( $csv ) . '">Download CSV</a></p>';
		echo '<table class="widefat striped" style="max-width:720px"><thead><tr><th>Email</th><th>Subscribed (UTC)</th><th>Source</th></tr></thead><tbody>';
		if ( ! $list ) {
			echo '<tr><td colspan="3">No subscribers yet.</td></tr>';
		}
		foreach ( array_slice( $list, 0, 500, true ) as $email => $row ) {
			echo '<tr><td>' . esc_html( $email ) . '</td><td>' . esc_html( $row['date'] ?? '' ) . '</td><td>' . esc_html( $row['source'] ?? '' ) . '</td></tr>';
		}
		echo '</tbody></table>';
		if ( count( $list ) > 500 ) {
			echo '<p>Showing the newest 500. Download the CSV for the full list.</p>';
		}
		echo '</div>';
	}

	public static function download_csv() {
		if ( ! current_user_can( 'manage_woocommerce' ) || ! check_admin_referer( 'bp_newsletter_csv' ) ) {
			wp_die( 'Not allowed.' );
		}
		nocache_headers();
		header( 'Content-Type: text/csv; charset=utf-8' );
		header( 'Content-Disposition: attachment; filename="newsletter-subscribers-' . gmdate( 'Y-m-d' ) . '.csv"' );
		$out = fopen( 'php://output', 'w' );
		fputcsv( $out, array( 'email', 'subscribed_utc', 'source' ) );
		foreach ( self::all() as $email => $row ) {
			fputcsv( $out, array( $email, $row['date'] ?? '', $row['source'] ?? '' ) );
		}
		fclose( $out );
		exit;
	}
}

BP_Storefront_Newsletter::init();
