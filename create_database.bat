@echo off
echo Creating restaurant_db database...
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS restaurant_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
echo Database created successfully!
pause
