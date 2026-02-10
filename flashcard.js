/*音を鳴らしながらカードをひっくり返す関数*/
function flipCard() {
  const cardElement = document.getElementById('card');
  const sound = document.getElementById('flip-sound');
  cardElement.classList.toggle('is-flipped');
  sound.currentTime = 0;
  sound.play();
}

/*表示する単語のリスト */
const wordList = [
  { english: "apple", japanese: "りんご"},
  { english: "university", japanese:"大学"},
  { english: "challenge", japanese: "挑戦"},
  { english: "programming", japanese: "プログラミング"},
];

/*何番目の単語を表示しているか覚えておく関数 */
let currentIndex = 0;

/*ボタンを押したら、音を鳴らしながら次の単語に切り替える関数 */
function nextWord() {
  const clickSound = document.getElementById('click-sound');
  clickSound.currentTime = 0;
  clickSound.play();

  const cardElement =document.getElementById('card')
  cardElement.classList.remove('is-flipped')
  
  setTimeout(() => {
    currentIndex = (currentIndex + 1) % wordList.length;
    document.querySelector('.card-flont p').innerText = wordList[currentIndex].english;
    document.querySelector('.card-back p').innerText = wordList[currentIndex].japanese;
    document.getElementById('progress').innerText = (currentIndex + 1) + " / " + wordList.length;
  }, 300); 
}

