/**
 * 易经原文精选片段
 * 用于背景文字滚动效果
 */

export const yijingTexts = [
    '天行健，君子以自强不息',
    '地势坤，君子以厚德载物',
    '云雷屯，君子以经纶',
    '山水蒙，童蒙求我',
    '水天需，君子以饮食宴乐',
    '天水讼，君子以作事谋始',
    '地水师，君子以容民畜众',
    '水地比，先王以建万国',
    '风天小畜，君子以懿文德',
    '天泽履，君子以辨上下',
    '地天泰，天地交而万物通',
    '天地否，君子以俭德辟难',
    '天火同人，君子以类族辨物',
    '火天大有，君子以遏恶扬善',
    '地山谦，君子以裒多益寡',
];

/**
 * 获取随机易经文本
 */
export const getRandomYijingText = () => {
    return yijingTexts[Math.floor(Math.random() * yijingTexts.length)];
};

/**
 * 获取多条随机文本（用于初始化滚动）
 */
export const getMultipleYijingTexts = (count = 5) => {
    const shuffled = [...yijingTexts].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
};

export default { yijingTexts, getRandomYijingText, getMultipleYijingTexts };
