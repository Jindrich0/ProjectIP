$(function() {
    $('.error').hide();
    $(".buttonQuery").click(function() {
        // validate and process form here

        $('.error').hide();

        let FIO = $("input#FIO").val();
        if (typeof FIO != "undefined"){
            if (FIO === "") {
                $("label#FIO_error").show();
                $(FIO).focus();
                return false;
            }
        }

        let telephone = $("input#telephone").val();
        if (typeof telephone != "undefined") {
            if (telephone === "") {
                $("label#telephone_error").show();
                $(telephone).focus();
                return false;
            }
            else if (telephone.includes('+') === false) {
                $("label#telephone_error").show();
                $(telephone).focus();
                return false;
            }
            else if (telephone.length !== 12) {
                $("label#telephone_error").show();
                $(telephone).focus();
                return false;
            }
        }


        let text = $("input#text").val();
        if (text === "") {
            $("label#text_error").show();
            $(text).focus();
            return false;
        }
        if (text.length < 6) {
            $("label#text_error").show();
            $(text).focus();
            return false;
        }


        let dataString = 'FIO='+ FIO + '&telephone=' + telephone + '&text=' + text;
        //alert (dataString);return false;
        $.ajax({
            type: "POST",
            url: "contactsRedirect.php",
            data: dataString,
            success: function() {
                $('#contact_form').html("<div id='message'></div>");
                $('#message').html("<h2>Вы задали вопрос!</h2>");
            }
        });
        return false;

    });
});