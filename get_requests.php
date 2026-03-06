<?php
include "db.php";

$phone = $_GET["phone"];

$res = $conn->query("SELECT * FROM work_requests WHERE labour_phone='$phone'");

$data=[];
while($row=$res->fetch_assoc()){
    $data[]=$row;
}

echo json_encode($data);
?>
