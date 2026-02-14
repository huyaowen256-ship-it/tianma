import lingqianData from '../data/lingqian.json';
import yijingData from '../data/yijing.json';

/**
 * 根据爻的值(6,7,8,9)计算卦象
 * @param {Array} lines - 6个爻的值，顺序为初爻到上爻 (Bottom to Top)
 * @returns {Object} 对应的卦象数据
 */
export const getHexagramFromLines = (lines) => {
    // 映射规则：9/7 -> 阳(|), 6/8 -> 阴(:)
    // yijing.json symbol是从上爻到初爻 (Top to Bottom)
    // lines数组是从初爻到上爻 (Bottom to Top)
    // 所以需要 reverse
    const symbol = [...lines].reverse().map(val => {
        return (val % 2 !== 0) ? '|' : ':';
    }).join('');

    return yijingData.find(h => h.symbol === symbol) || yijingData[0];
};

/**
 * 抽灵签 (随机)
 * @returns {Object} 抽中的签数据
 */
export const drawLingqian = () => {
    const randomIndex = Math.floor(Math.random() * lingqianData.length);
    return lingqianData[randomIndex];
};

/**
 * 测今日运势
 * 修改为随机模式，满足用户"想要重抽"的需求
 * @returns {Object} 抽中的签数据
 */
export const drawDailyLuck = () => {
    // 纯随机，不再基于日期哈希
    const randomIndex = Math.floor(Math.random() * lingqianData.length);
    return lingqianData[randomIndex];
};

/**
 * 易经起卦 (简化版：时间 + 输入文本的哈希)
 * @param {string} input - 用户输入的问题
 * @returns {Object} 卦象数据
 */
export const castHexagram = (input = '') => {
    const timestamp = Date.now();
    const seed = `${input}-${timestamp}`;

    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
        const char = seed.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }

    // 64卦
    const index = Math.abs(hash) % 64; // 确保在0-63范围内

    // 如果 yijingData 尚未完整填充，避免越界
    const safeIndex = index % yijingData.length;

    return yijingData[safeIndex];
};
