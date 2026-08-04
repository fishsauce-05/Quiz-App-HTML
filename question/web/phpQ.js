const phpQ = [
    {
        question: 'PHP là viết tắt của gì?',
        answers: [
            'PHP: Hypertext Preprocessor',
            'Personal Hypertext Processor',
            'Private Home Page'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'PHP server scripts được bao quanh bởi delimiter nào?',
        answers: [
            '<?php...?>',
            '<?php>...</?>',
            '<script>...</script>',
            '<&>...</&>'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Làm thế nào để viết "Hello World" trong PHP?',
        answers: [
            'echo "Hello World";',
            '"Hello World";',
            'Document.Write("Hello World");'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Tất cả variables trong PHP bắt đầu bằng symbol nào?',
        answers: [
            '$',
            '!',
            '&'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Cách đúng để kết thúc một PHP statement là gì?',
        answers: [
            ';',
            '.',
            '</php>',
            'Dòng mới'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'PHP syntax giống nhất với ngôn ngữ nào?',
        answers: [
            'JavaScript',
            'Perl and C',
            'VBScript'
        ],
        correct: 1,
        explanation: ''
    },
    {
        question: 'Làm thế nào để lấy information từ form được submit bằng method "get"?',
        answers: [
            '$_GET[];',
            'Request.QueryString;',
            'Request.Form;'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Khi dùng POST method, variables được hiển thị trong URL.',
        answers: [
            'Sai',
            'Đúng'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Trong PHP, bạn có thể dùng cả single quotes (\' \') và double quotes (" ") cho strings.',
        answers: [
            'Đúng',
            'Sai'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Include files bắt buộc phải có file extension ".inc".',
        answers: [
            'Sai',
            'Đúng'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Cách đúng để include file "time.inc" là gì?',
        answers: [
            '<?php include "time.inc"; ?>',
            '<?php include file="time.inc"; ?>',
            '<!-- include file="time.inc" -->',
            '<?php include:"time.inc"; ?>'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Cách đúng để tạo function trong PHP là gì?',
        answers: [
            'function myFunction()',
            'create myFunction()',
            'new_function myFunction()'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Cách đúng để mở file "time.txt" ở chế độ readable là gì?',
        answers: [
            'fopen("time.txt","r");',
            'open("time.txt","read");',
            'open("time.txt");',
            'fopen("time.txt","r+");'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'PHP cho phép bạn gửi emails trực tiếp từ script.',
        answers: [
            'Đúng',
            'Sai'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Superglobal variable nào chứa information về headers, paths và script locations?',
        answers: [
            '$_SESSION',
            '$_GET',
            '$_SERVER',
            '$GLOBALS'
        ],
        correct: 2,
        explanation: ''
    },
    {
        question: 'Cách đúng để cộng 1 vào variable $count là gì?',
        answers: [
            '$count++;',
            '++count',
            'count++;',
            '$count =+1'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Một cách đúng để thêm comment trong PHP là gì?',
        answers: [
            '/*...*/',
            '*\\...\\*',
            '<comment>...</comment>',
            '<!--...-->'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'PHP có thể chạy trên Microsoft Windows IIS (Internet Information Server).',
        answers: [
            'Đúng',
            'Sai'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Các functions die() và exit() làm chính xác cùng một việc.',
        answers: [
            'Sai',
            'Đúng'
        ],
        correct: 1,
        explanation: ''
    },
    {
        question: 'Variable nào dưới đây có tên không hợp lệ?',
        answers: [
            '$myVar',
            '$my-Var',
            '$my_Var'
        ],
        correct: 1,
        explanation: ''
    },
    {
        question: 'Làm thế nào để tạo cookie trong PHP?',
        answers: [
            'setcookie()',
            'createcookie',
            'makecookie()'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Trong PHP, cách duy nhất để output text là dùng echo.',
        answers: [
            'Đúng',
            'Sai'
        ],
        correct: 1,
        explanation: ''
    },
    {
        question: 'Làm thế nào để tạo array trong PHP?',
        answers: [
            '$cars = array("Volvo", "BMW", "Toyota");',
            '$cars = array["Volvo", "BMW", "Toyota"];',
            '$cars = "Volvo", "BMW", "Toyota";'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'if statement được dùng để execute code chỉ khi một condition được chỉ định là true.',
        answers: [
            'Đúng',
            'Sai'
        ],
        correct: 0,
        explanation: ''
    },
    {
        question: 'Operator nào được dùng để kiểm tra hai values bằng nhau và cùng data type?',
        answers: [
            '==',
            '!=',
            '=',
            '==='
        ],
        correct: 3,
        explanation: ''
    }
];


