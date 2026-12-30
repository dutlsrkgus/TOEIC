// 파랭이 단어·기출 단어장·필기노트·필기 단어장을 암호화해 paraengi.json을 만드는 도구. 단어 파일을 고친 뒤 실행: node make_paraengi.js
// 비밀번호는 paraengi_password.txt에서 읽어요 (깃허브에 올리지 않음)
const fs = require('fs'), c = require('crypto');
const PW = 'paraengi_password.txt';
if (!fs.existsSync(PW)) {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
  fs.writeFileSync(PW, [0, 1, 2].map(() => Array.from({length:4}, () => abc[c.randomInt(abc.length)]).join('')).join('-') + '\n');
}
const pw = fs.readFileSync(PW, 'utf8').toLowerCase().replace(/[^a-z0-9]/g, '');
if (pw.length < 12) throw new Error('비밀번호는 영문·숫자 12자 이상이어야 해요');
const [words, ex, gichul, gnote, gvoca] = new Function(['norangi.js', 'norangi_ex.js', 'gichul.js', 'gnote.js', 'gvoca.js'].map(f => fs.readFileSync(f, 'utf8')).join('\n') + ';return [NORANGI, EXTRA_EX, GICHUL, GNOTE, GVOCA]')();
const salt = c.randomBytes(16), iv = c.randomBytes(12), iter = 600000;
const g = c.createCipheriv('aes-256-gcm', c.pbkdf2Sync(pw, salt, iter, 32, 'sha256'), iv);
const data = Buffer.concat([g.update(JSON.stringify({words, ex, gichul, gnote, gvoca}), 'utf8'), g.final(), g.getAuthTag()]);
fs.writeFileSync('paraengi.json', JSON.stringify({iter, salt:salt.toString('base64'), iv:iv.toString('base64'), data:data.toString('base64')}));
console.log(`paraengi.json: 파랭이 ${words.length}단어, 기출 ${gichul.words.length}개·문제 ${gichul.quiz.length}개, 필기노트 ${gnote.length}단원, 필기 단어 ${gvoca.reduce((n, d) => n + d.w.length, 0)}개`);
