document.getElementById('time').innerHTML = new Date().toLocaleString() /* CSS와는 다르게 getElementById로 불러온다.*/ /* new Date()로 날짜와 시간을 불러온다. */ /* get이란 함수로 원하는 날짜,시간,연도 중에 고를 수 있다 */ /* toLocaleString()는 그 지역의 언어로 시간과 날짜가 나온다. */

function pink() {
    document.body.style.backgroundColor='pink'
} /* pink() 함수를 선언 : 함수가 실행되면 바탕화면을 pink로 바꾼다. */

function lightblue() {
    document.body.style.backgroundColor='lightblue'
}

function yellow() {
    document.body.style.backgroundColor='yellow'
}

function Reset() {
    document.body.style.backgroundColor='linen'
}

function showhtml() {
    document.getElementById('fig').src = 'img/HTML5.png'
    document.getElementById('desc').innerHTML = 'HTML은 구조적 웹 문서를 작성하는데 사용하는 마크업 언어이다.'
}

function showcss() {
    document.getElementById('fig').src = 'img/CSS.png'
    document.getElementById('desc').innerHTML = '<span style="color:red;">CSS3는 HTML 문서의 스타일을 지정하기 위한 언어이다.'
}

function showjs() {
    document.getElementById('fig').src = 'img/JS.png'
    document.getElementById('desc').innerHTML = 'Javascript는 웹을 위한 프로그래밍 언어이며 웹 문서에서 동작을 실행할 수 있다.'
}

function hide() {
    document.getElementById('fig').src = ' '
    document.getElementById('desc').innerHTML = ' '
}