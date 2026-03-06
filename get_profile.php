<?php
include "db.php";

$phone = $_GET["phone"];

$res = $conn->query("SELECT * FROM labour_profiles WHERE phone='$phone'");
echo json_encode($res->fetch_assoc());
?>
