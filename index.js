// ==UserScript==
// @name         辅助出餐插件
// @namespace    https://threeant.cn/
// @version      0.3
// @description  辅助确认美团、饿了么、京东秒送外卖订单。
// @author       ThreeAnt
// @match        *://*.meituan.com/*
// @match        *://*.jddj.com/*
// @match        *://*.ele.me/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=csdn.net
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        unsafeWindow
// @grant        GM_xmlhttpRequest
// @require      https://code.jquery.com/jquery-3.6.0.min.js
// ==/UserScript==

/**
 * 免责声明：
 * 1. 本脚本仅用于学习和研究目的，开发者不对其适用性和安全性做出任何保证。
 * 2. 使用本脚本可能违反美团、饿了么、京东等平台的服务条款和用户协议。
 * 3. 用户应自行承担使用本脚本产生的所有风险和责任，包括但不限于账号封禁、法律纠纷等。
 * 4. 开发者不对使用本脚本导致的任何直接或间接损失（包括但不限于经济损失、数据丢失等）负责。
 * 5. 在使用本脚本前，请您仔细阅读并遵守各平台的服务协议、隐私政策和相关法律法规。
 * 6. 如果您不同意本免责声明的任何内容，请立即停止使用本脚本。
 * 7. 您的使用行为将被视为对本免责声明全部内容的认可和接受。
 */

(function () {
    'use strict';

    // 添加配置页面样式
    GM_addStyle(`
        .amd-config-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 999999;
            display: none;
            justify-content: center;
            align-items: center;
        }
        
        .amd-config-modal {
            background: white;
            border-radius: 12px;
            padding: 24px;
            width: 90%;
            max-width: 500px;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            position: relative;
        }
        
        .amd-config-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 12px;
            border-bottom: 2px solid #f0f0f0;
        }
        
        .amd-config-title {
            font-size: 20px;
            font-weight: bold;
            color: #333;
            margin: 0;
        }
        
        .amd-config-close {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #999;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.2s;
        }
        
        .amd-config-close:hover {
            background: #f5f5f5;
            color: #666;
        }
        
        .amd-config-section {
            margin-bottom: 20px;
        }
        
        .amd-config-section-title {
            font-size: 16px;
            font-weight: 600;
            color: #333;
            margin-bottom: 12px;
            display: flex;
            align-items: center;
        }
        
        .amd-config-section-title::before {
            content: "⚙️";
            margin-right: 8px;
        }
        
        .amd-config-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 12px;
            padding: 12px;
            background: #f8f9fa;
            border-radius: 8px;
            border: 1px solid #e9ecef;
        }
        
        .amd-config-label {
            font-size: 14px;
            color: #555;
            font-weight: 500;
        }
        
        .amd-config-input {
            width: 80px;
            padding: 6px 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 14px;
            text-align: center;
        }
        
        .amd-config-input:focus {
            outline: none;
            border-color: #007bff;
            box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
        }
        
        .amd-config-buttons {
            display: flex;
            gap: 12px;
            justify-content: flex-end;
            margin-top: 24px;
            padding-top: 20px;
            border-top: 1px solid #e9ecef;
        }
        
        .amd-config-btn {
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .amd-config-btn-primary {
            background: #007bff;
            color: white;
        }
        
        .amd-config-btn-primary:hover {
            background: #0056b3;
        }
        
        .amd-config-btn-secondary {
            background: #6c757d;
            color: white;
        }
        
        .amd-config-btn-secondary:hover {
            background: #545b62;
        }
        
        .amd-config-toggle {
            position: fixed;
            top: 20px;
            right: 20px;
            background: #007bff;
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            font-size: 18px;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
            z-index: 999998;
            transition: all 0.3s;
        }
        
        .amd-config-toggle:hover {
            background: #0056b3;
            transform: scale(1.1);
        }
        
        .amd-config-status {
            position: fixed;
            top: 80px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 8px 12px;
            border-radius: 20px;
            font-size: 12px;
            z-index: 999997;
            box-shadow: 0 2px 8px rgba(40, 167, 69, 0.3);
        }
        
        .amd-config-status.disabled {
            background: #dc3545;
        }
        
        .time-config-group {
            display: flex;
            gap: 10px;
            align-items: center;
        }
        
        .time-config-separator {
            color: #666;
            font-weight: bold;
        }
    `);

    // 配置对象
    const CONFIG = {
        // 时间配置
        refreshInterval: 60 * 1000, // 刷新间隔时间，单位毫秒
        startTime: { hour: 10, minute: 0, second: 0 }, // 开始时间 10:00:00
        endTime: { hour: 22, minute: 10, second: 0 }, // 结束时间 22:10:00
        processDelay: 3000, // 处理延迟时间
        tabClickDelay: 5000, // 点击标签页后的延迟时间
        
        // 出餐时间阈值（默认值，会被用户配置覆盖）
        mealTimeThreshold: {
            meituan: 6, // 美团：超过X分钟
            jddj: 6,    // 京东：超过X分钟
            ele: 6      // 饿了么：小于X分钟
        },
        
        // 平台配置
        platforms: {
            meituan: {
                name: 'meituan',
                selectors: {
                    tabWrapper: '.tab-wrapper_a5d60',
                    tabContent: '.container_a3e2a',
                    timeElement: '.time_da9e8',
                    submitButton: '.submit-button_5c3f5',
                    tabIndex: 3
                }
            },
            ele: {
                name: 'ele',
                selectors: {
                    microApp: '#microApp',
                    tabList: '.ant-tabs-nav-list',
                    spinContainer: '.ant-spin-container',
                    timeElement: ':scope > div:nth-child(3) > div:nth-child(2) > p > span',
                    submitButton: ':scope > div:nth-child(3) > button',
                    tabIndex: 3
                }
            },
            jddj: {
                name: 'jddj',
                selectors: {
                    radioTagBox: '.radioTag-box',
                    baseCardList: '.base-cardList',
                    cardContent: '.base-cardList-content',
                    desc: '.desc',
                    timeInfo: '.preparation-info-top-time',
                    submitButton: '.preparation-info-top-btn > *',
                    tabIndex: 3
                }
            }
        }
    };

    // 配置管理器
        const ConfigManager = {
            // 获取配置
            getConfig() {
                const savedConfig = GM_getValue('amd_config', {});
                return {
                    ...CONFIG.mealTimeThreshold,
                    ...savedConfig
                };
            },

            // 保存配置
            saveConfig(config) {
                GM_setValue('amd_config', config);
                Logger.info('配置已保存');
            },

            // 重置配置
            resetConfig() {
                GM_setValue('amd_config', {});
                Logger.info('配置已重置为默认值');
            },

            // 获取当前配置值
            getThreshold(platform) {
                const config = this.getConfig();
                return config[platform] || CONFIG.mealTimeThreshold[platform];
            },

            // 获取开始时间配置
            getStartTime() {
                const config = this.getConfig();
                return config.startTime || CONFIG.startTime;
            },

            // 获取结束时间配置
            getEndTime() {
                const config = this.getConfig();
                return config.endTime || CONFIG.endTime;
            },

            // 获取刷新间隔配置（单位：秒）
            getRefreshInterval() {
                const config = this.getConfig();
                return config.refreshInterval || CONFIG.refreshInterval / 1000; // 默认60秒
            }
        };

    // 配置页面管理器
        const ConfigPage = {
            isVisible: false,

            // 创建配置页面
            create() {
                // 检查是否已经存在配置页面
                if (document.getElementById('amd-config-overlay')) {
                    this.show();
                    return;
                }

                const overlay = document.createElement('div');
                overlay.className = 'amd-config-overlay';
                overlay.id = 'amd-config-overlay';

                const config = ConfigManager.getConfig();
                const startTime = ConfigManager.getStartTime();
                const endTime = ConfigManager.getEndTime();
                const refreshInterval = ConfigManager.getRefreshInterval();

            overlay.innerHTML = `
                <div class="amd-config-modal">
                    <div class="amd-config-header">
                        <h3 class="amd-config-title">外卖出餐自动上报 - 配置</h3>
                        <button class="amd-config-close" id="amd-config-close-btn">×</button>
                    </div>
                    
                    <div class="amd-config-section">
                        <div class="amd-config-section-title">出餐时间阈值设置</div>
                        
                        <div class="amd-config-item">
                            <span class="amd-config-label">美团外卖 (超过X分钟自动出餐)</span>
                            <input type="number" class="amd-config-input" id="meituan-threshold" 
                                   value="${config.meituan || 6}" min="1" max="60">
                        </div>
                        
                        <div class="amd-config-item">
                            <span class="amd-config-label">饿了么 (小于X分钟自动出餐)</span>
                            <input type="number" class="amd-config-input" id="ele-threshold" 
                                   value="${config.ele || 6}" min="1" max="60">
                        </div>
                        
                        <div class="amd-config-item">
                            <span class="amd-config-label">京东秒送 (超过X分钟自动出餐)</span>
                            <input type="number" class="amd-config-input" id="jddj-threshold" 
                                   value="${config.jddj || 6}" min="1" max="60">
                        </div>
                    </div>
                    
                    <div class="amd-config-section">
                        <div class="amd-config-section-title">刷新频率配置</div>
                        
                        <div class="amd-config-item">
                            <span class="amd-config-label">页面刷新间隔 (秒)</span>
                            <input type="number" class="amd-config-input" id="refresh-interval" 
                                   value="${refreshInterval}" min="5" max="300">
                        </div>
                    </div>
                    
                    <div class="amd-config-section">
                        <div class="amd-config-section-title">运行时间配置</div>
                        
                        <div class="amd-config-item">
                            <span class="amd-config-label">开始时间</span>
                            <div class="time-config-group">
                                <input type="number" class="amd-config-input" id="start-hour" 
                                       value="${startTime.hour}" min="0" max="23">
                                <span class="time-config-separator">:</span>
                                <input type="number" class="amd-config-input" id="start-minute" 
                                       value="${startTime.minute}" min="0" max="59">
                                <span class="time-config-separator">:</span>
                                <input type="number" class="amd-config-input" id="start-second" 
                                       value="${startTime.second}" min="0" max="59">
                            </div>
                        </div>
                        
                        <div class="amd-config-item">
                            <span class="amd-config-label">结束时间</span>
                            <div class="time-config-group">
                                <input type="number" class="amd-config-input" id="end-hour" 
                                       value="${endTime.hour}" min="0" max="23">
                                <span class="time-config-separator">:</span>
                                <input type="number" class="amd-config-input" id="end-minute" 
                                       value="${endTime.minute}" min="0" max="59">
                                <span class="time-config-separator">:</span>
                                <input type="number" class="amd-config-input" id="end-second" 
                                       value="${endTime.second}" min="0" max="59">
                            </div>
                        </div>
                    </div>
                    
                    <div class="amd-config-buttons">
                        <button class="amd-config-btn amd-config-btn-secondary" id="amd-config-reset-btn">
                            重置默认
                        </button>
                        <button class="amd-config-btn amd-config-btn-primary" id="amd-config-save-btn">
                            保存配置
                        </button>
                    </div>
                </div>
            `;

            document.body.appendChild(overlay);
            this.isVisible = true;
            overlay.style.display = 'flex';

            // 添加事件监听器
            this.addEventListeners(overlay);

            // 点击遮罩层关闭
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    this.hide();
                }
            });

            // ESC键关闭
            document.addEventListener('keydown', this.handleKeydown);
        },

        // 添加事件监听器
        addEventListeners(overlay) {
            // 关闭按钮
            const closeBtn = overlay.querySelector('#amd-config-close-btn');
            if (closeBtn && !closeBtn.hasAttribute('data-listener-added')) {
                closeBtn.addEventListener('click', () => {
                    this.hide();
                });
                closeBtn.setAttribute('data-listener-added', 'true');
            }

            // 保存按钮
            const saveBtn = overlay.querySelector('#amd-config-save-btn');
            if (saveBtn && !saveBtn.hasAttribute('data-listener-added')) {
                saveBtn.addEventListener('click', () => {
                    this.save();
                });
                saveBtn.setAttribute('data-listener-added', 'true');
            }

            // 重置按钮
            const resetBtn = overlay.querySelector('#amd-config-reset-btn');
            if (resetBtn && !resetBtn.hasAttribute('data-listener-added')) {
                resetBtn.addEventListener('click', () => {
                    this.reset();
                });
                resetBtn.setAttribute('data-listener-added', 'true');
            }
        },

        // 显示配置页面
        show() {
            const overlay = document.getElementById('amd-config-overlay');
            if (overlay) {
                overlay.style.display = 'flex';
                this.isVisible = true;
                
                // 确保事件监听器已添加
                this.addEventListeners(overlay);
                
                document.addEventListener('keydown', this.handleKeydown);
            }
        },

        // 隐藏配置页面
        hide() {
            const overlay = document.getElementById('amd-config-overlay');
            if (overlay) {
                overlay.style.display = 'none';
                this.isVisible = false;
                document.removeEventListener('keydown', this.handleKeydown);
            }
        },

        // 保存配置
            save() {
                const config = {
                    meituan: parseInt(document.getElementById('meituan-threshold').value) || 6,
                    ele: parseInt(document.getElementById('ele-threshold').value) || 6,
                    jddj: parseInt(document.getElementById('jddj-threshold').value) || 6,
                    startTime: {
                        hour: parseInt(document.getElementById('start-hour').value) || 0,
                        minute: parseInt(document.getElementById('start-minute').value) || 0,
                        second: parseInt(document.getElementById('start-second').value) || 0
                    },
                    endTime: {
                        hour: parseInt(document.getElementById('end-hour').value) || 0,
                        minute: parseInt(document.getElementById('end-minute').value) || 0,
                        second: parseInt(document.getElementById('end-second').value) || 0
                    },
                    refreshInterval: parseInt(document.getElementById('refresh-interval').value) || 60
                };

            // 验证配置
            if (config.meituan < 1 || config.meituan > 60 ||
                config.ele < 1 || config.ele > 60 ||
                config.jddj < 1 || config.jddj > 60) {
                alert('出餐时间阈值必须在1-60分钟之间！');
                return;
            }

            // 验证刷新间隔配置
            if (config.refreshInterval < 5 || config.refreshInterval > 300) {
                alert('刷新间隔必须在5-300秒之间！');
                return;
            }

            // 验证时间配置
            if (config.startTime.hour < 0 || config.startTime.hour > 23 ||
                config.startTime.minute < 0 || config.startTime.minute > 59 ||
                config.startTime.second < 0 || config.startTime.second > 59 ||
                config.endTime.hour < 0 || config.endTime.hour > 23 ||
                config.endTime.minute < 0 || config.endTime.minute > 59 ||
                config.endTime.second < 0 || config.endTime.second > 59) {
                alert('时间配置无效！请输入0-23之间的小时数和0-59之间的分钟数、秒数。');
                return;
            }

            // 验证开始时间是否早于结束时间
            const startTimeSeconds = config.startTime.hour * 3600 + config.startTime.minute * 60 + config.startTime.second;
            const endTimeSeconds = config.endTime.hour * 3600 + config.endTime.minute * 60 + config.endTime.second;
            if (startTimeSeconds >= endTimeSeconds) {
                alert('开始时间必须早于结束时间！');
                return;
            }

            ConfigManager.saveConfig(config);
            this.hide();
            
            // 显示保存成功提示
            this.showToast('配置保存成功！', 'success');
        },

        // 重置配置
        reset() {
            if (confirm('确定要重置为默认配置吗？')) {
                ConfigManager.resetConfig();
                this.hide();
                this.showToast('配置已重置！', 'info');
            }
        },

        // 显示提示信息
        showToast(message, type = 'info') {
            const toast = document.createElement('div');
            toast.className = `amd-config-status ${type === 'error' ? 'disabled' : ''}`;
            toast.textContent = message;
            toast.style.display = 'block';
            
            document.body.appendChild(toast);
            
            setTimeout(() => {
                if (document.body.contains(toast)) {
                    document.body.removeChild(toast);
                }
            }, 3000);
        },

        // 键盘事件处理
        handleKeydown: function(e) {
            if (e.key === 'Escape') {
                window.amdConfigPage.hide();
            }
        }
    };

    // 配置按钮管理器
    const ConfigButton = {
        // 创建配置按钮
        create() {
            // 检查是否已经存在配置按钮
            if (document.getElementById('amd-config-toggle')) {
                return;
            }

            const button = document.createElement('button');
            button.className = 'amd-config-toggle';
            button.innerHTML = '⚙️';
            button.title = '外卖出餐配置';
            button.id = 'amd-config-toggle';
            
            button.addEventListener('click', () => {
                if (ConfigPage.isVisible) {
                    ConfigPage.hide();
                } else {
                    ConfigPage.create();
                }
            });

            document.body.appendChild(button);
        },

        // 创建状态指示器
        createStatus() {
            // 检查是否已经存在状态指示器
            if (document.getElementById('amd-config-status')) {
                return;
            }

            const status = document.createElement('div');
            status.className = 'amd-config-status';
            status.id = 'amd-config-status';
            status.textContent = '自动出餐已启用';
            status.style.display = 'block';
            
            document.body.appendChild(status);
        },

        // 更新状态
        updateStatus(enabled) {
            const status = document.getElementById('amd-config-status');
            if (status) {
                status.textContent = enabled ? '自动出餐已启用' : '自动出餐已禁用';
                status.className = enabled ? 'amd-config-status' : 'amd-config-status disabled';
            }
        }
    };

    // 日志工具类
    const Logger = {
        info: (message, platform = '') => {
            const prefix = platform ? `[${platform}]` : '[系统]';
            console.log(`${prefix} ${message}`);
        },
        warn: (message, platform = '') => {
            const prefix = platform ? `[${platform}]` : '[系统]';
            console.warn(`${prefix} ${message}`);
        },
        error: (message, error = null, platform = '') => {
            const prefix = platform ? `[${platform}]` : '[系统]';
            console.error(`${prefix} ${message}`, error || '');
        }
    };

    // 工具函数
    const Utils = {
    // 判断当前时间是否在允许的执行区间
        isInAllowedTime() {
        const now = new Date();
        const current = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
            const startTime = ConfigManager.getStartTime();
            const endTime = ConfigManager.getEndTime();
            const start = startTime.hour * 3600 + startTime.minute * 60 + startTime.second;
            const end = endTime.hour * 3600 + endTime.minute * 60 + endTime.second;
        return current >= start && current <= end;
        },

        // 获取当前平台
        getCurrentPlatform() {
            const hostname = window.location.hostname;
            return Object.keys(CONFIG.platforms).find(p => hostname.includes(p));
        },

        // 安全执行函数
        safeExecute(fn, errorMessage, platform = '') {
            try {
                return fn();
            } catch (error) {
                Logger.error(errorMessage, error, platform);
                return null;
            }
        },

        // 等待元素出现
        waitForElement(selector, timeout = 10000) {
            return new Promise((resolve, reject) => {
                const element = document.querySelector(selector);
                if (element) {
                    resolve(element);
                    return;
                }

                const observer = new MutationObserver((mutations, obs) => {
                    const element = document.querySelector(selector);
                    if (element) {
                        obs.disconnect();
                        resolve(element);
                    }
                });

                observer.observe(document.body, {
                    childList: true,
                    subtree: true
                });

                setTimeout(() => {
                    observer.disconnect();
                    reject(new Error(`Element ${selector} not found within ${timeout}ms`));
                }, timeout);
            });
        }
    };

    // 主函数
    function main() {
        // 检查是否在iframe中运行，如果是则跳过配置界面初始化
        if (window !== window.top) {
            Logger.info('脚本在iframe中运行，跳过配置界面初始化');
        } else {
            // 只在主窗口中初始化配置界面
            initConfigUI();
        }

        if (!Utils.isInAllowedTime()) {
            const startTime = ConfigManager.getStartTime();
            const endTime = ConfigManager.getEndTime();
            Logger.info(`当前时间不在允许的执行区间（${startTime.hour}:${startTime.minute.toString().padStart(2, '0')}:${startTime.second.toString().padStart(2, '0')}-${endTime.hour}:${endTime.minute.toString().padStart(2, '0')}:${endTime.second.toString().padStart(2, '0')}），脚本不执行。`);
            if (window === window.top) {
                ConfigButton.updateStatus(false);
            }
            return;
        }

        const platformKey = Utils.getCurrentPlatform();
        if (!platformKey) {
            Logger.warn(`不支持的平台: ${window.location.hostname}`);
            if (window === window.top) {
                ConfigButton.updateStatus(false);
            }
            return;
        }

        Logger.info(`检测到平台: ${platformKey}`);
        if (window === window.top) {
            ConfigButton.updateStatus(true);
        }
        
        const platformConfig = CONFIG.platforms[platformKey];

        // 延迟处理订单
        setTimeout(() => {
            Utils.safeExecute(
                () => process(platformConfig),
                '处理订单出错',
                platformKey
            );
        }, CONFIG.processDelay);

        // 设置页面刷新
            const refreshInterval = ConfigManager.getRefreshInterval() * 1000; // 转换为毫秒
            setTimeout(() => {
                Logger.info('页面即将刷新');
                window.location.reload();
            }, refreshInterval);
    }

    // 初始化配置界面
    function initConfigUI() {
        // 检查是否在iframe中运行
        if (window !== window.top) {
            Logger.info('脚本在iframe中运行，跳过配置界面初始化');
            return;
        }

        // 检查是否已经初始化过
        if (window.amdConfigInitialized) {
            return;
        }

        // 等待页面加载完成
        setTimeout(() => {
            ConfigButton.create();
            ConfigButton.createStatus();
            
            // 将配置页面暴露到全局，供HTML中的onclick使用
            window.amdConfigPage = ConfigPage;
            
            // 标记已初始化
            window.amdConfigInitialized = true;
        }, 1000);
    }

    // 平台处理器
    const PlatformProcessor = {
        // 处理订单分发
        process: function(config) {
            const processors = {
                meituan: () => this.processMeituanOrders(config),
                ele: () => this.processEleOrders(config),
                jddj: () => this.processJdOrders(config)
            };

            const processor = processors[config.name];
            if (processor) {
                Utils.safeExecute(processor, `处理${config.name}订单失败`, config.name);
            } else {
                Logger.warn(`未知平台: ${config.name}`);
            }
        },

        // 点击标签页
        clickTab: async function(config) {
            const { selectors } = config;
            const tabElement = document.querySelector(selectors.tabWrapper || selectors.microApp || selectors.radioTagBox);
            
            if (!tabElement) {
                Logger.warn('未找到标签页容器', config.name);
                return false;
            }

            const tabList = tabElement.querySelector(selectors.tabList || '');
            const targetTab = tabList ? tabList.children[selectors.tabIndex] : tabElement.children[selectors.tabIndex];
            
            if (targetTab) {
                targetTab.click();
                Logger.info('已点击待出餐菜单', config.name);
                return true;
            } else {
                Logger.warn('未找到待出餐标签页', config.name);
                return false;
            }
        },

        // 美团订单处理
        processMeituanOrders: async function(config) {
            Logger.info('开始处理美团订单', config.name);
            
        try {
            const tabWraList = document.querySelector('.tab-wrapper_a5d60');
            if (!tabWraList) return;
            const tabContentList = tabWraList.children[1];
            tabContentList?.children[3]?.click();
                Logger.info('已点击待出餐菜单', config.name);
                
            setTimeout(() => {
                const divList = document.querySelectorAll('.container_a3e2a');
                    let processedCount = 0;

                divList.forEach(div => {
                    if (div.innerText.includes('备餐中')) {
                        const timeElem = div.querySelector('.time_da9e8');
                        if (!timeElem) return;
                        const time = timeElem.innerText;
                            const threshold = ConfigManager.getThreshold('meituan');
                            
                            if (TimeUtils.isTimeGreaterThan(time, `00:${threshold.toString().padStart(2, '0')}:00`)) {
                            div.querySelector('.submit-button_5c3f5')?.click();
                                processedCount++;
                                Logger.info(`备餐时间(${time})大于${threshold}分钟，已点击确认出餐按钮`, config.name);
                            window.location.reload();
                        }
                    }
                });

                    if (processedCount === 0) {
                        Logger.info('没有需要处理的订单', config.name);
                    }
            }, 5000);
        } catch (e) {
                Logger.error('处理异常', e, config.name);
            }
        },

        // 饿了么订单处理
        processEleOrders: async function(config) {
            Logger.info('开始处理饿了么订单', config.name);
            
        try {
            const microApp = document.getElementById('microApp');
            if (!microApp) return;
            const tabList = microApp.querySelector('.ant-tabs-nav-list');
            tabList?.children[3]?.click();
                Logger.info('已点击待出餐菜单', config.name);
                
            setTimeout(() => {
                const spinContainer = microApp.querySelector('.ant-spin-container');
                if (!spinContainer) return;
                    Logger.info('获取到待出餐列表', config.name);
                    
                Array.from(spinContainer.children).forEach(item => {
                    if (item.innerText.includes('承诺出餐倒计时')) {
                        const timeElem = item.querySelector(':scope > div:nth-child(3) > div:nth-child(2) > p > span');
                        const btnElem = item.querySelector(':scope > div:nth-child(3) > button');
                        if (!timeElem || !btnElem) return;
                        const time = timeElem.innerText;
                            const threshold = ConfigManager.getThreshold('ele');
                            
                            if (TimeUtils.isTimeLessThan(time, `${threshold}分00秒`)) {
                            btnElem.click();
                                Logger.info(`出餐倒计时(${time})小于${threshold}分钟，点击确认出餐`, config.name);
                            } else {
                                Logger.info(`出餐倒计时(${time})大于${threshold}分钟`, config.name);
                            }
                    }
                });
            }, 5000);
        } catch (e) {
                Logger.error('处理异常', e, config.name);
            }
        },

        // 京东订单处理
        processJdOrders: async function(config) {
            Logger.info('开始处理京东订单', config.name);
            
        try {
            const radioTagBox = document.querySelector('.radioTag-box');
            radioTagBox?.children[3]?.click();
            const baseCardList = document.querySelector('.base-cardList');
            if (!baseCardList) return;
                
            Array.from(baseCardList.children).forEach(item => {
                if (item.className !== 'base-cardList-content') return;
                const desc = item.querySelector('.desc')?.innerText || '';
                if (desc.includes('备餐中')) {
                    const info = item.querySelector('.preparation-info-top-time');
                    const time = info?.children[1]?.innerText;
                        const threshold = ConfigManager.getThreshold('jddj');
                        
                        if (time && TimeUtils.isTimeGreaterThan(time, `00:${threshold.toString().padStart(2, '0')}:00`)) {
                        item.querySelector('.preparation-info-top-btn > *')?.click();
                            Logger.info(`备餐时间(${time})大于${threshold}分钟，已点击确认出餐按钮`, config.name);
                        }
                }
            });
        } catch (e) {
                Logger.error('处理异常', e, config.name);
            }
        }
    };

    // 时间工具类
    const TimeUtils = {
        // 时间比较工具，用于美团和京东 (HH:MM:SS 格式)
        isTimeGreaterThan: function(current, target) {
            const toSeconds = (timeStr) => {
                const [h = 0, m = 0, s = 0] = (timeStr || '').split(':').map(Number);
            return h * 3600 + m * 60 + s;
        };
        return toSeconds(current) > toSeconds(target);
        },

        // 时间比较工具，用于饿了么 (X分Y秒 格式)
        isTimeLessThan: function(current, target) {
            const toSeconds = (timeStr) => {
                const match = (timeStr || '').match(/(\d+)分(\d+)秒/);
            if (!match) return 0;
                const [, minutes, seconds] = match.map(Number);
                return minutes * 60 + seconds;
        };
        return toSeconds(current) < toSeconds(target);
        }
    };

    // 更新主函数调用
    function process(config) {
        PlatformProcessor.process(config);
    }

    // 启动主函数
    window.addEventListener('load', main);
})();