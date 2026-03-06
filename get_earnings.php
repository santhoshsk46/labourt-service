<?php
include "db.php";

$phone = $_GET["phone"];

$res = $conn->query("SELECT * FROM payments WHERE labour_phone='$phone'");

$data=[];
while($row=$res->fetch_assoc()){
    $data[]=$row;
}

echo json_encode($data);
?>
