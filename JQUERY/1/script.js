$(document).ready(function () {

    // ========== Practical 1: Hide a paragraph using jQuery ==========
    $(".para-to-hide").hide();

    // ========== Practical 2: Show a hidden element using a button ==========
    $("#showHiddenBtn").click(function () {
        $(".hidden-para").show();
    });

    // ========== Practical 3: Hide and Show buttons ==========
    $("#hideBtn").click(function () {
        $(".toggle-para").hide();
    });
    $("#showBtn").click(function () {
        $(".toggle-para").show();
    });

    // ========== Practical 4: ID and Class selectors ==========
    $("#styleById").click(function () {
        $("#main-heading").addClass("jquery-styled");
        $(".highlight").removeClass("jquery-styled");
    });
    $("#styleByClass").click(function () {
        $(".highlight").addClass("jquery-styled");
        $("#main-heading").removeClass("jquery-styled");
    });
    $("#resetStyles").click(function () {
        $("#main-heading").removeClass("jquery-styled");
        $(".highlight").removeClass("jquery-styled");
    });
});
