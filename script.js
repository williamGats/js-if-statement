const okButton = document.getElementById("output")
const resultParagraph = document.getElementById('result');

okButton.addEventListener('click', function() {
    let isUserReady = confirm("Are you raedy?");
    console.log(isUserReady);
    resultParagraph.textContent= `User confirmation status: ${isUserReady}`;

    if (isUserReady) {
        alert("User ready");
    } else {
        alert("User not ready");
    }
});
