import React from 'react';

/**
 * 易经卦象可视化组件 (Pro Max版)
 * 视觉优化：
 * 1. 增加上下卦分隔 (Trigram separation)
 * 2. 优化线条质感 (圆角 + 微渐变)
 * 3. 阴爻间距调整，避免“左右分离感”过强
 */
const HexagramVisual = ({ symbol, size = 'normal', color = 'var(--color-primary)' }) => {
    if (!symbol) return null;

    // 解析符号：| 为阳爻，: 为阴爻
    // 字符串顺序：上 -> 下 (index 0 -> 5)
    // 上卦：0,1,2；下卦：3,4,5
    const lines = symbol.split('').map(char => char === '|');

    const isLarge = size === 'large';
    const containerWidth = isLarge ? 240 : 140;
    const lineHeight = isLarge ? 28 : 16;
    const gap = isLarge ? 14 : 8; // 线条间距
    const trigramGap = isLarge ? 32 : 20; // 上下卦巨大间距

    // 阴爻中间的断开宽度
    const yinGap = isLarge ? containerWidth * 0.15 : containerWidth * 0.15;
    const yinLineWidth = (containerWidth - yinGap) / 2;

    // 动态计算线条样式
    const lineStyle = {
        height: `${lineHeight}px`,
        borderRadius: `${lineHeight / 2}px`, // 全圆角
        backgroundColor: color,
        boxShadow: '0 2px 4px rgba(178, 34, 34, 0.15)', // 柔和阴影
        transition: 'all 0.3s ease'
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: isLarge ? '40px' : '20px',
            // 背景装饰可根据需求添加，保持简洁
            width: 'fit-content',
            margin: '0 auto'
        }}>
            {lines.map((isYang, index) => {
                // 判断是否需要添加额外的上下卦间距 (在第3爻上方，即index 2和3之间)
                // 实际上index 0,1,2是上卦，3,4,5是下卦。所以gap应在 index 2 之后？
                // 不，是在绘制 index 3 之前增加 margin-top? 或者在 index 2 之后增加 margin-bottom?
                // Let's settle: index 2 is the bottom of Upper Trigram. index 3 is top of Lower Trigram.
                const isEndOfUpper = index === 2;

                return (
                    <div key={index} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        width: `${containerWidth}px`,
                        marginBottom: isEndOfUpper ? `${trigramGap}px` : (index === 5 ? 0 : `${gap}px`)
                    }}>
                        {isYang ? (
                            // 阳爻：实心长条
                            <div style={{ ...lineStyle, width: '100%' }} />
                        ) : (
                            // 阴爻：两段短条
                            <>
                                <div style={{ ...lineStyle, width: `${yinLineWidth}px` }} />
                                <div style={{ ...lineStyle, width: `${yinLineWidth}px` }} />
                            </>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default HexagramVisual;
