import html2canvas from 'html2canvas';

/**
 * 将指定DOM元素转换为图片并下载
 * @param {HTMLElement} elementToCapture - 需要生成海报的DOM元素
 * @param {string} fileName - 下载的文件名
 */
export const generatePoster = async (elementToCapture, fileName = 'tianma-kaiyun-poster.png') => {
    if (!elementToCapture) return;

    try {
        const canvas = await html2canvas(elementToCapture, {
            scale: 2, // 提高清晰度
            useCORS: true, // 允许跨域图片
            backgroundColor: '#F5E6C9', // 确保背景色
            logging: false,
        });

        const imgData = canvas.toDataURL('image/png');

        // 创建下载链接
        const link = document.createElement('a');
        link.href = imgData;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        return true;
    } catch (error) {
        console.error('海报生成失败:', error);
        return false;
    }
};
