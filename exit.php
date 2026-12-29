<?php
setcookie('id', "", time() - 3600, "/");
setcookie('fio', "", time() - 3600, "/");

unset($_COOKIE['id']);
unset($_COOKIE['fio']);

header('Location: index.php');
exit( );