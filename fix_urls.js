const fs = require('fs');
const data = JSON.parse(fs.readFileSync('C:/Users/eun00/Desktop/my-project/data/trends.json', 'utf8'));

const realUrls = {
  theAIsearch: [
    "https://www.youtube.com/watch?v=KaQbt6NYrzY",
    "https://www.youtube.com/watch?v=KRE8JqTAEQk",
    "https://www.youtube.com/watch?v=YRyjkmmW5Ek",
    "https://www.youtube.com/watch?v=1ONwQzauqkc",
    "https://www.youtube.com/watch?v=8grIT-xK50M",
    "https://www.youtube.com/watch?v=jXxVyW0WCDE",
    "https://www.youtube.com/watch?v=fnMAIa2PEAk",
    "https://www.youtube.com/watch?v=hSQciQsxV2w"
  ],
  mreflow: [
    "https://www.youtube.com/watch?v=4dZ0VYjB8N8",
    "https://www.youtube.com/watch?v=_CIL2g1oMSQ",
    "https://www.youtube.com/watch?v=iMDibaO4dXw",
    "https://www.youtube.com/watch?v=sNCPV-Og9A8",
    "https://www.youtube.com/watch?v=5cMZqjrgq6Y",
    "https://www.youtube.com/watch?v=SlRzTFx8Qtg",
    "https://www.youtube.com/watch?v=JSetfLwM5sI",
    "https://www.youtube.com/watch?v=YHpiTd4_wac"
  ],
  jocoding: [
    "https://www.youtube.com/watch?v=N3bDGKe0cJk",
    "https://www.youtube.com/watch?v=p6W4DH3X4nI",
    "https://www.youtube.com/watch?v=_Ysmm7jMTxs",
    "https://www.youtube.com/watch?v=P3jFI-VpyLg",
    "https://www.youtube.com/watch?v=amPH_30P4Go",
    "https://www.youtube.com/watch?v=gIuhSRoCYPk",
    "https://www.youtube.com/watch?v=SwlnpG1u4mY",
    "https://www.youtube.com/watch?v=uNVGRzonAxM"
  ],
  SkillLeapAI: [
    "https://www.youtube.com/watch?v=NDsfACJALfY",
    "https://www.youtube.com/watch?v=56IeB1CZEYY",
    "https://www.youtube.com/watch?v=7HErPVFNO0Q",
    "https://www.youtube.com/watch?v=RgwN70bpYeo",
    "https://www.youtube.com/watch?v=4Efe3QLZBkI",
    "https://www.youtube.com/watch?v=U6R9QHNJYb8",
    "https://www.youtube.com/watch?v=E9enKu1BFhg",
    "https://www.youtube.com/watch?v=hwdshmkNYcE"
  ],
  aiadvantage: [
    "https://www.youtube.com/watch?v=7R3ZIVF-c1I",
    "https://www.youtube.com/watch?v=VZ0wKU5A_nM",
    "https://www.youtube.com/watch?v=R_LFTlwV5sw",
    "https://www.youtube.com/watch?v=KFVUQAYHwzI",
    "https://www.youtube.com/watch?v=aU5jApm8fWU",
    "https://www.youtube.com/watch?v=kXK_C50MO2w",
    "https://www.youtube.com/watch?v=arVyX0VcoD0",
    "https://www.youtube.com/watch?v=p5YryWYOyuc"
  ]
};

for (const channel in data.channelsData) {
    let urlIdx = 0;
    data.channelsData[channel].forEach(video => {
        const isFake = !video.url.match(/v=[A-Za-z0-9_-]{11}/) || video.url.includes('_2026_');
        if (isFake) {
            video.url = realUrls[channel][urlIdx % realUrls[channel].length];
        }
        urlIdx++;
    });
}

fs.writeFileSync('C:/Users/eun00/Desktop/my-project/data/trends.json', JSON.stringify(data, null, 2));
console.log('URLs replaced successfully.');
