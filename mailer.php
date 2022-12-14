<?php
    // My modifications to mailer script from:
    // http://webpresenceseo.wordpress.com
    // Added input sanitizing to prevent injection

    // Only process POST reqeusts.
    $lang_form = $_POST["lang_form"];
    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        // Get the form fields and remove whitespace.
        $name = strip_tags(trim($_POST["name"]));
        $name = str_replace(array("\r","\n"),array(" "," "),$name);
        $subject = trim($_POST["subject"]);
        $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
        $message = trim($_POST["message"]);
        $department = trim($_POST["department"]);

        // Check that data was sent to the mailer.
        if ( empty($name) OR empty($message) OR !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            // Set a 400 (bad request) response code and exit.
            // http_response_code(400);
            echo json_encode(['message' => show_message_result_form('problem_form',$lang_form), 'type' => 'error']);
            exit;
        }

        // Set the recipient email address.
        // FIXME: Update this to your desired email address.
        $recipient = "";
        if($department == 'clients'){
            $recipient = 'clients@parsiteb.com';
        } elseif($department == 'physicians'){
            $recipient = 'physicians@parsiteb.com';
        } elseif($department == 'resellers'){
            $recipient = 'resellers@parsiteb.com';
        }

        // Set the email subject.
        $subject = "$subject";
        // Build the email content.
        $email_content = "Name: $name\n";
        $email_content .= "Email: $email\n\n";
        $email_content .= "Message:\n$message\n";

        // Build the email headers.
        $email_headers = "From: $name <$email>";

//        echo json_encode(['k' => 14, 'v' => 15], true);

        // Send the email.
        if (mail($recipient, $subject, $email_content, $email_headers)) {
            // Set a 200 (okay) response code.
            // http_response_code(200);
           echo json_encode(['message' => show_message_result_form('success',$lang_form), 'type' => 'success']);
        } else {
            // Set a 500 (internal server error) response code.
            // http_response_code(500);
            echo json_encode(['message' => show_message_result_form('not_send', $lang_form), 'type' => 'error']);
        }

    } else {
        // Not a POST request, set a 403 (forbidden) response code.
        // http_response_code(403);
        echo json_encode(['message' => show_message_result_form('problem_not_send', $lang_form), 'type' => 'error']);
    }

    function show_message_result_form($type_message,$lang_form){
        $messages = [
            'fa' => [
                'success' => "متشکرم! پیام شما ارسال شد.",
                'not_send' => "اوه! مشکلی پیش آمد و نتوانستیم پیام شما را ارسال کنیم.",
                'problem_not_send' => "مشکلی در ارسال شما وجود داشت، لطفاً دوباره امتحان کنید.",
                'problem_form' => "اوه! مشکلی در ثبت نام شما رخ داده است. لطفا فرم را تکمیل کنید و دوباره امتحان کنید."
            ],
            'en' => [
                "success" => "Thank You! Your message has been sent.",
                "not_send" => "Oops! Something went wrong and we couldn`t send your message",
                "problem_not_send" => "There was a problem with your submission, please try again.",
                "problem_form" => "Oops! There was a problem with your submission. Please complete the form and try again."
            ],
            'ar' => [
                "success" => "Thank You! Your message has been sent.",
                "not_send" => "Oops! Something went wrong and we couldn`t send your message",
                "problem_not_send" => "There was a problem with your submission, please try again.",
                "problem_form" => "Oops! There was a problem with your submission. Please complete the form and try again."
            ]
        ];

        $result = "";
        switch ($type_message){
            case "success" :
                $result = $messages[$lang_form]['success'];
                break;
            case "not_send" :
                $result = $messages[$lang_form]['not_send'];
                break;
            case "problem_not_send" :
                $result = $messages[$lang_form]['problem_not_send'];
                break;
            case "problem_form" :
                $result = $messages[$lang_form]['problem_form'];
                break;
        }
        return $result;
    }
?>
