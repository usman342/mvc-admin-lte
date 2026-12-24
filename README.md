# MVC Admin LTE

A small PHP MVC starter with the AdminLTE 4.10.5 (Bootstrap 5.3.9) admin theme.

- Requires PHP 8.3 or newer
- Dependencies
  - Simple PHP Router https://github.com/skipperbent/simple-php-router
  - PHP Dotenv https://github.com/vlucas/phpdotenv
  - Tamtamchik Simple Flash https://github.com/tamtamchik/simple-flash
  - Rakit Validation https://github.com/rakit/validation
  - AWS SDK PHP https://github.com/aws/aws-sdk-php
  - PHP MySQLi Database Class https://github.com/ThingEngineer/PHP-MySQLi-Database-Class
- Front-end files (copied into `public/plugins` and `public/dist`)
  - AdminLTE 4.10.5, Bootstrap 5.3.9, Bootstrap Icons 1.13.2, OverlayScrollbars 2.17.1, Source Sans 3 (5.3.2)
  - jQuery 4.1.0, Select2 4.2.0, Date Range Picker 4.0.2, Moment 2.31.0
  - DataTables 3.1.8 with Buttons 4.1.4 and Responsive 4.1.1, JSZip 3.10.2, pdfmake 0.3.16

## Installation

1. Clone the repository: `git clone https://github.com/usman342/mvc-admin-lte.git`
2. The PHP packages are already in `vendor`. To reinstall them, run `composer install`.
3. Use the project folder itself as the web root, because the pages load their files from `/public/...`. On Apache, turn on `mod_rewrite` and allow `.htaccess`.

To try it on your own computer, run `php -S localhost:8000` in the project folder and open http://localhost:8000.

## Configuration

Fill in the `.env` file:

| Setting | What it is |
| --- | --- |
| `BASE_DIR` | Full path of the project folder, without a slash at the end |
| `CACHE_DIR` | Folder for the compiled views, with a slash at the end. PHP must be able to write to it |
| `DEFAULT_TITLE` | Browser tab title |
| `WEBSITE_TITLE` | Name shown in the sidebar and footer |
| `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | MySQL database login |
| `SES_ACCESS_KEY`, `SES_SECRET_ACCESS_KEY` | Amazon SES keys for sending email |

Do not commit real passwords or keys, and make sure the web server does not serve the `.env` file.

## Pages

- Routes are in `app/routes.php`, controllers in `app/Controllers` and views in `app/Views`.
- The home page prints "Hello World". To show the dashboard instead, use `Template::view('dashboard.html');` in `app/Controllers/WelcomeController.php`.
- For a page with a DataTables table, add `{% include html/datatables.html %}` to the view to load the table styles.
- The menu at the top right switches between light, dark and auto mode.

## Updating packages

- PHP: run `composer update`. Packages are chosen for PHP 8.3 (`config.platform` in `composer.json`).
- Front-end: replace the files in `public/plugins` and `public/dist`, then update the versions listed above.

## License

This project is licensed under the MIT License.

## Developed By

- [Muhammad Usman](https://github.com/usman342)

