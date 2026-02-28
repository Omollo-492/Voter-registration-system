<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Voter Registration System</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <h1>Voter Registration System</h1>

        <div class="form-section">
            <h2>Register New Voter</h2>
            <form id="registrationForm" method="POST" action="register.php">
                <div class="form-group">
                    <label for="full_name">Full Name:</label>
                    <input type="text" id="full_name" name="full_name" required>
                </div>
                <div class="form-group">
                    <label for="id_number">ID Number:</label>
                    <input type="text" id="id_number" name="id_number" required>
                </div>
                <button type="submit">Register Voter</button>
            </form>
            <div id="formMessage"><?php echo isset($message) ? $message : ''; ?></div>
        </div>

        <div class="voters-section">
            <h2>Registered Voters</h2>
            <button onclick="loadVoters()">Refresh List</button>
            <div id="votersList"></div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>