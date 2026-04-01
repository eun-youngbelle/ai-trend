const fs = require('fs');
const path = require('path');

// Paths
const CHANNELS_PATH = path.join(__dirname, '../data/channels.json');
const TRENDS_PATH = path.join(__dirname, '../data/trends.json');

/**
 * 이 스크립트는 새로운 유튜브 영상을 가져오고, AI 분석을 거쳐 
 * trends.json에 데이터를 누적하는 과정을 시뮬레이션합니다.
 */
async function fetchAndAccumulate() {
    console.log("Starting trend accumulation process...");

    // 1. Load existing data
    const channels = JSON.parse(fs.readFileSync(CHANNELS_PATH, 'utf8'));
    let trends = JSON.parse(fs.readFileSync(TRENDS_PATH, 'utf8'));

    // 2. Simulate fetching new videos from 2026-04-01
    // 실제 구현 시 Google YouTube API를 호출합니다.
    const newVideos = [
        {
            channelId: "jocoding",
            title: "AI 에이전트 개발 실전 가이드 2026",
            videoId: "new001",
            publishedAt: new Date().toISOString(),
            insight: "실제 비즈니스 로직에 에이전트를 결합하는 구체적인 코드 예시를 제공합니다.",
            keyPoints: ["LangGraph 2.0 활용법", "에이전트 상태 관리 최적화", "비용 절감 전략"]
        }
    ];

    console.log(`Found ${newVideos.length} new videos.`);

    // 3. Accumulate Data
    newVideos.forEach(v => {
        if (!trends.channelsData[v.channelId]) {
            trends.channelsData[v.channelId] = [];
        }
        
        // 중복 방지 (이미 존재하는 VideoID인지 확인)
        const exists = trends.channelsData[v.channelId].some(existing => existing.videoId === v.videoId);
        if (!exists) {
            trends.channelsData[v.channelId].unshift(v); // 최신 영상을 앞에 추가
            console.log(`Added new video: ${v.title}`);
        }
    });

    // 4. Recalculate Common Insights (Simulated AI Aggregation)
    // 실제 구현 시 모든 데이터를 LLM에 넣어 공통 인사이트를 추출합니다.
    trends.updatedAt = new Date().toISOString();
    
    // 예시: 멘션 횟수 업데이트 시뮬레이션
    trends.commonInsights[0].mentions += 1; 

    // 5. Save back to trends.json
    fs.writeFileSync(TRENDS_PATH, JSON.stringify(trends, null, 2));
    console.log("trends.json has been updated successfully.");
}

fetchAndAccumulate().catch(console.error);
