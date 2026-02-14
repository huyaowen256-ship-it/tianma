import React from 'react';

/**
 * 太极图SVG组件
 */
export const TaijiSymbol = ({ size = 200, className = '' }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
    >
        {/* 外圆 */}
        <circle cx="50" cy="50" r="48" fill="none" stroke="#8B4513" strokeWidth="2" opacity="0.6" />

        {/* 阴阳鱼 */}
        <g>
            {/* 阳鱼 (白色) */}
            <path
                d="M 50,50 m 0,-48 a 48,48 0 0,1 0,96 a 24,24 0 0,1 0,-48 a 24,24 0 0,0 0,-48 z"
                fill="#FFFFFF"
                opacity="0.9"
            />
            {/* 阴鱼 (深色) */}
            <path
                d="M 50,50 m 0,-48 a 48,48 0 0,0 0,96 a 24,24 0 0,0 0,-48 a 24,24 0 0,1 0,-48 z"
                fill="#2C2C2C"
                opacity="0.8"
            />

            {/* 阳眼 (黑点) */}
            <circle cx="50" cy="26" r="6" fill="#2C2C2C" opacity="0.9" />
            {/* 阴眼 (白点) */}
            <circle cx="50" cy="74" r="6" fill="#FFFFFF" opacity="0.9" />
        </g>
    </svg>
);

/**
 * 八卦符号数据
 * 乾☰ 兑☱ 离☲ 震☳ 巽☴ 坎☵ 艮☶ 坤☷
 */
const baguaData = [
    { name: '乾', lines: [1, 1, 1], angle: 0, symbol: '☰' },
    { name: '兑', lines: [0, 1, 1], angle: 45, symbol: '☱' },
    { name: '离', lines: [1, 0, 1], angle: 90, symbol: '☲' },
    { name: '震', lines: [0, 0, 1], angle: 135, symbol: '☳' },
    { name: '巽', lines: [1, 1, 0], angle: 180, symbol: '☴' },
    { name: '坎', lines: [0, 1, 0], angle: 225, symbol: '☵' },
    { name: '艮', lines: [1, 0, 0], angle: 270, symbol: '☶' },
    { name: '坤', lines: [0, 0, 0], angle: 315, symbol: '☷' },
];

/**
 * 单个八卦符号组件
 */
export const BaguaGlyph = ({ lines, size = 30, className = '' }) => {
    const lineHeight = size / 8;
    const lineWidth = size * 0.8;
    const gap = lineHeight * 0.5;

    return (
        <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            {lines.map((isYang, index) => {
                const y = size / 2 + (index - 1) * (lineHeight + gap);

                if (isYang) {
                    // 阳爻：实线
                    return (
                        <line
                            key={index}
                            x1={(size - lineWidth) / 2}
                            y1={y}
                            x2={(size + lineWidth) / 2}
                            y2={y}
                            stroke="#D4AF37"
                            strokeWidth={lineHeight}
                            strokeLinecap="round"
                        />
                    );
                } else {
                    // 阴爻：断线
                    const gapSize = lineWidth * 0.2;
                    return (
                        <g key={index}>
                            <line
                                x1={(size - lineWidth) / 2}
                                y1={y}
                                x2={(size - gapSize) / 2}
                                y2={y}
                                stroke="#D4AF37"
                                strokeWidth={lineHeight}
                                strokeLinecap="round"
                            />
                            <line
                                x1={(size + gapSize) / 2}
                                y1={y}
                                x2={(size + lineWidth) / 2}
                                y2={y}
                                stroke="#D4AF37"
                                strokeWidth={lineHeight}
                                strokeLinecap="round"
                            />
                        </g>
                    );
                }
            })}
        </svg>
    );
};

/**
 * 八卦环组件
 */
export const BaguaRing = ({ radius = 150, className = '' }) => {
    return (
        <div className={className} style={{ width: radius * 2, height: radius * 2 }}>
            {baguaData.map((gua, index) => {
                const angle = (gua.angle * Math.PI) / 180;
                const x = radius + Math.cos(angle) * (radius * 0.75);
                const y = radius + Math.sin(angle) * (radius * 0.75);

                return (
                    <div
                        key={gua.name}
                        className="bagua-glyph-wrapper"
                        style={{
                            position: 'absolute',
                            left: `${x}px`,
                            top: `${y}px`,
                            transform: 'translate(-50%, -50%)',
                        }}
                    >
                        <BaguaGlyph lines={gua.lines} size={30} />
                        <div className="bagua-name">{gua.name}</div>
                    </div>
                );
            })}
        </div>
    );
};

/**
 * 获取随机卦象（用于流光效果）
 */
export const getRandomGuaSymbol = () => {
    // 生成随机六爻（六十四卦）
    const lines = Array.from({ length: 6 }, () => Math.random() > 0.5 ? 1 : 0);
    return lines;
};

export default { TaijiSymbol, BaguaGlyph, BaguaRing, getRandomGuaSymbol };
