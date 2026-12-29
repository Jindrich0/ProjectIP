<?php

include_once("../connect.php");

$telephone = $_POST['tel'] ?? '';
$password = $_POST['password'] ?? '';

$sqlrequest = "SELECT `telephone`, `password`, `id`, `FIO`
               FROM `users`
               WHERE `telephone` = ?";

$stmt = mysqli_prepare($connect, $sqlrequest);

if (!$stmt) {
    die("Ошибка SQL: " . mysqli_error($connect));
}

mysqli_stmt_bind_param($stmt, "s", $telephone);
mysqli_stmt_execute($stmt);

mysqli_stmt_bind_result($stmt, $db_tel, $db_password, $db_id, $db_fio);

if (mysqli_stmt_fetch($stmt)) {
    $row = ['password' => $db_password, 'id' => $db_id, 'FIO' => $db_fio];

    if ($password === $row['password']) {

        setcookie('id', $row['id'], time() + 3600, "/");
        setcookie('fio', $row['FIO'], time() + 3600, "/");

        header("Location: ../persacc/lichkab.php");
        exit;

    } else {
        echo "Неверные данные!";
    }

} else {
    echo "Пользователь не найден!";
}

mysqli_stmt_close($stmt);
