<?php
class StudentInformation {
    private $studentName;
    private $collegeCourse;
    private $yearLevel;

    public function getName() {
        return $this->studentName;
    }

    public function setName($studentName) {
        $this->studentName = $studentName;
    }
    public function getCourse() {
        return $this->collegeCourse;
    }

    public function setCourse($collegeCourse) {
        $this->collegeCourse = $collegeCourse;
    }
    public function getYearLevel() {
        return $this->yearLevel;
    }

    public function setYearLevel($yearLevel) {
        $this->yearLevel = $yearLevel;
    }
}

if (isset($_POST['submit'])) {
    $student = new StudentInformation();
    $student->setName($_POST['name']);
    $student->setCourse($_POST['course']);
    $student->setYearLevel($_POST['yearLevel']);

    echo "<h2>Student Details:</h2>";
    echo "Student Name: " . $student->getName() . "<br>";
    echo "College Course: " . $student->getCourse() . "<br>";
    echo "Year Level: " . $student->getYearLevel() . "<br>";
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Student Registration Form</title>
    <style>
        body {
            font-family: Arial, sans-serif;
        }
        .container {
            width: 40%;
            margin: 40px auto;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }

        label {
            display: block;
            margin-bottom: 10px;
        }

        input[type="text"] {
            width: 90%;
            height: 40px;
            margin-bottom: 20px;
            padding: 10px;
            border: 1px solid #ccc;
        }

        input[type="submit"] {
            width: 100%;
            height: 40px;
            background-color: #c23c14;
            color: #fff;
            padding: 10px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>Student Registration Form</h2>
        <form method="POST" action="<?php echo $_SERVER['PHP_SELF']; ?>">
            <label for="name">Student Name:</label>
            <input type="text" id="name" name="name"><br>
            <label for="course">College Course:</label>
            <input type="text" id="course" name="course"><br>
            <label for="yearLevel">Year Level:</label>
            <input type="text" id="yearLevel" name="yearLevel"><br>
            <input type="submit" value="Submit" name="submit">
        </form>
    </div>
</body>
</html>
