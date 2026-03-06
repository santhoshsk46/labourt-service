<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$name = $data["name"];
$phone = $data["phone"];
$location = $data["location"];
$skill = $data["skill"];
$wage = $data["wage"];
$image = $data["image"];

$sql = "INSERT INTO labour_profiles(name,phone,location,skill,wage,profile_image)
VALUES('$name','$phone','$location','$skill','$wage','$image')
ON DUPLICATE KEY UPDATE
name='$name',
location='$location',
skill='$skill',
wage='$wage',
profile_image='$image'";

$conn->query($sql);

echo json_encode(["status"=>"success"]);
?>
