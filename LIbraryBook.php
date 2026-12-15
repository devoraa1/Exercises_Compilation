<?php
class LibraryBook {
    private $bookTitle;
    private $bookAuthor;
    private $bookStatus;

    public function __construct($bookTitle, $bookAuthor) {
        $this->bookTitle = $bookTitle;
        $this->bookAuthor = $bookAuthor;
        $this->bookStatus = "Available";
    }

    public function markAsBorrowed() {
        $this->bookStatus = "Borrowed";
    }

    public function markAsReturned() {
        $this->bookStatus = "Returned";
    }

    public function fetchDetails() {
        return "Book Title: " . $this->bookTitle . "<br>Book Author: " . $this->bookAuthor . "<br>Book Status: " . $this->bookStatus;
    }
}

if (isset($_POST['borrow']) || isset($_POST['return'])) {
    $book = new LibraryBook($_POST['bookTitle'], $_POST['bookAuthor']);

    if (isset($_POST['borrow'])) {
        $book->markAsBorrowed();
    } elseif (isset($_POST['return'])) {
        $book->markAsReturned();
    }

    echo "<h2>Book Information:</h2>";
    echo $book->fetchDetails();
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Library Book Management</title>
    <style>
        body {
            font-family: Arial, sans-serif;
        }
        .container {
            width: 50%;
        
        }

        input[type="text"] {
            width: 100%;
            height: 40px;
            margin-bottom: 20px;
            padding: 10px;
            border: 1px solid #ccc;
        }

        input[type="submit"] {
            width: 45%;
            height: 40px;
            padding: 10px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }

        .borrow {
            background-color: #4CAF50;
            color: #fff;
        }

        .return {
            background-color: #c23c14;
            color: #fff;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>Library Book Management</h2>
        <form method="POST" action="<?php echo $_SERVER['PHP_SELF']; ?>">
            <label for="bookTitle">Book Title:</label>
            <input type="text" name="bookTitle"><br>
            <label for="bookAuthor">Book Author:</label>
            <input type="text" name="bookAuthor"><br>
            <input type="submit" value="Borrow Book" name="borrow" class="borrow">
            <input type="submit" value="Return Book" name="return" class="return">
        </form>
    </div>
</body>
</html>
