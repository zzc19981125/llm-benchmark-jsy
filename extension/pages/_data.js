const CATALOG = {
    "deepseek": {
        "id": "deepseek",
        "name": "DeepSeek",
        "api_base_url": {"openai": "https://api.deepseek.com", "anthropic": "https://api.deepseek.com/anthropic"},
        "versions": [{
            "id": "deepseek-v4-pro",
            "name": "DeepSeek-V4-Pro",
            "modality": "text",
            "protocols": ["openai", "anthropic"],
            "context": 1000000,
            "maxOutput": 384000,
            "temp": {"min": 0, "max": 2, "default": 1},
            "topp": {"min": 0, "max": 1, "default": 1},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"currency": "CNY"},
            "rate_limits": {"concurrency": 500, "note": "官网仅公布并发数"},
            "baseline": {
                "model_id": "deepseek-v4-pro",
                "display_name": "DeepSeek-V4-Pro",
                "protocols": ["openai", "anthropic"],
                "context_window": {
                    "official_value": "1M tokens",
                    "parsed": 1000000,
                    "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                },
                "max_output_tokens": {
                    "official_value": "384K tokens",
                    "parsed": 384000,
                    "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing",
                    "note": "384K=384000(十进制);若为二进制K则393216,需API实测确认"
                },
                "features": {
                    "streaming": {"value": true, "source": "https://api-docs.deepseek.com/zh-cn/"},
                    "function_calling": {
                        "value": true,
                        "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                    },
                    "json_output": {"value": true, "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"},
                    "fim": {
                        "value": true,
                        "note": "non-thinking mode only",
                        "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                    },
                    "chat_prefix_completion": {
                        "value": true,
                        "note": "Beta",
                        "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                    },
                    "thinking_mode": {"value": true, "source": "https://api-docs.deepseek.com/zh-cn/"}
                },
                "pricing": {
                    "input_cache_hit_per_million": {"value": 0.025, "currency": "CNY"},
                    "input_cache_miss_per_million": {"value": 3, "currency": "CNY"},
                    "output_per_million": {"value": 6, "currency": "CNY"},
                    "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                },
                "concurrency_limit": {
                    "value": 500,
                    "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                },
                "temperature_range": {
                    "min": 0,
                    "max": 2,
                    "default": 1,
                    "source": "https://api-docs.deepseek.com/zh-cn/api/create-chat-completion",
                    "note": "建议只改temp或top_p其一"
                },
                "top_p_range": {
                    "min": 0,
                    "max": 1,
                    "default": 1,
                    "source": "https://api-docs.deepseek.com/zh-cn/api/create-chat-completion"
                },
                "frequency_penalty": {
                    "status": "deprecated",
                    "note": "已不再支持,传了无效",
                    "source": "https://api-docs.deepseek.com/zh-cn/api/create-chat-completion"
                },
                "presence_penalty": {
                    "status": "deprecated",
                    "note": "已不再支持,传了无效",
                    "source": "https://api-docs.deepseek.com/zh-cn/api/create-chat-completion"
                },
                "stream": {
                    "default": false,
                    "note": "SSE,以 [DONE] 结尾",
                    "source": "https://api-docs.deepseek.com/zh-cn/api/create-chat-completion"
                },
                "rpm": "NOT_PUBLISHED(官网仅公布并发数,无RPM)",
                "tpm": "NOT_PUBLISHED(官网仅公布并发数,无TPM)",
                "benchmark_scores": {
                    "status": "not_published_as_text",
                    "note": "官网新闻页仅以图片(v4-benchmark.png)呈现,无文本数值"
                },
                "gaps": []
            }
        }, {
            "id": "deepseek-flash",
            "name": "DeepSeek-V4.1-Flash",
            "modality": "text",
            "protocols": ["openai", "anthropic"],
            "context": 1000000,
            "maxOutput": 384000,
            "temp": {"min": 0, "max": 2, "default": 1},
            "topp": {"min": 0, "max": 1, "default": 1},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"currency": "CNY"},
            "rate_limits": {"concurrency": 2500, "note": "官网仅公布并发数"},
            "baseline": {
                "model_id": "deepseek-flash",
                "display_name": "DeepSeek-V4.1-Flash",
                "protocols": ["openai", "anthropic"],
                "context_window": {
                    "official_value": "1M tokens",
                    "parsed": 1000000,
                    "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                },
                "max_output_tokens": {
                    "official_value": "384K tokens",
                    "parsed": 384000,
                    "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing",
                    "note": "同v4-pro"
                },
                "features": {
                    "streaming": {"value": true, "source": "https://api-docs.deepseek.com/zh-cn/"},
                    "function_calling": {
                        "value": true,
                        "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                    },
                    "json_output": {"value": true, "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"},
                    "fim": {
                        "value": true,
                        "note": "non-thinking mode only",
                        "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                    },
                    "chat_prefix_completion": {
                        "value": true,
                        "note": "Beta",
                        "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                    },
                    "thinking_mode": {
                        "value": true,
                        "note": "默认思考模式;映射自弃用的deepseek-reasoner",
                        "source": "https://api-docs.deepseek.com/zh-cn/"
                    }
                },
                "pricing": {
                    "input_cache_hit_per_million": {"value": 0.02, "currency": "CNY"},
                    "input_cache_miss_per_million": {"value": 1, "currency": "CNY"},
                    "output_per_million": {"value": 2, "currency": "CNY"},
                    "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                },
                "concurrency_limit": {
                    "value": 2500,
                    "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
                },
                "temperature_range": {
                    "min": 0,
                    "max": 2,
                    "default": 1,
                    "source": "https://api-docs.deepseek.com/zh-cn/api/create-chat-completion"
                },
                "top_p_range": {
                    "min": 0,
                    "max": 1,
                    "default": 1,
                    "source": "https://api-docs.deepseek.com/zh-cn/api/create-chat-completion"
                },
                "frequency_penalty": {
                    "status": "deprecated",
                    "note": "已不再支持,传了无效",
                    "source": "https://api-docs.deepseek.com/zh-cn/api/create-chat-completion"
                },
                "presence_penalty": {
                    "status": "deprecated",
                    "note": "已不再支持,传了无效",
                    "source": "https://api-docs.deepseek.com/zh-cn/api/create-chat-completion"
                },
                "stream": {
                    "default": false,
                    "note": "SSE,以 [DONE] 结尾",
                    "source": "https://api-docs.deepseek.com/zh-cn/api/create-chat-completion"
                },
                "rpm": "NOT_PUBLISHED(官网仅公布并发数,无RPM)",
                "tpm": "NOT_PUBLISHED(官网仅公布并发数,无TPM)",
                "benchmark_scores": {
                    "status": "not_published_as_text",
                    "note": "官网新闻页仅以图片(v4-benchmark.png)呈现,无文本数值"
                },
                "gaps": []
            }
        }]
    }, "kimi": {
        "id": "kimi",
        "name": "Kimi / Moonshot AI",
        "api_base_url": {"openai_compatible": "https://api.kimi.com/coding/v1"},
        "versions": [
        {"id": "k3.1-pro", "name": "Kimi K3.1 Pro", "modality": "text(coding)", "protocols": ["openai_compatible"], "context": 1048576, "maxOutput": "NOT_PUBLISHED", "features": {"streaming": true, "function_calling": true, "vision": true, "thinking_mode": true, "system_prompt": true, "coding_agent": true}, "pricing": {"input": "NOT_PUBLISHED", "output": "NOT_PUBLISHED", "currency": "CNY", "note": "Coding Plan 套餐额度内计费"}, "rate_limits": {"rpm": null, "tpm": null, "note": "Coding Plan 账号档位"}},
        {"id": "k3.1-pro-highspeed", "name": "Kimi K3.1 Pro Highspeed", "modality": "text(coding)", "protocols": ["openai_compatible"], "context": 1048576, "maxOutput": "NOT_PUBLISHED", "features": {"streaming": true, "function_calling": true, "vision": true, "thinking_mode": true, "system_prompt": true, "coding_agent": true}, "pricing": {"input": "NOT_PUBLISHED", "output": "NOT_PUBLISHED", "currency": "CNY", "note": "Coding Plan 套餐额度内计费"}, "rate_limits": {"rpm": null, "tpm": null, "note": "Coding Plan 账号档位"}},
        {"id": "kimi-for-coding", "name": "Kimi For Coding", "modality": "text(coding)", "protocols": ["openai_compatible"], "context": 1048576, "maxOutput": "NOT_PUBLISHED", "features": {"streaming": true, "function_calling": true, "vision": true, "thinking_mode": true, "system_prompt": true, "coding_agent": true}, "pricing": {"input": "NOT_PUBLISHED", "output": "NOT_PUBLISHED", "currency": "CNY", "note": "Coding Plan 套餐额度内计费"}, "rate_limits": {"rpm": null, "tpm": null, "note": "Coding Plan 账号档位"}},
        {"id": "kimi-for-coding-highspeed", "name": "Kimi For Coding Highspeed", "modality": "text(coding)", "protocols": ["openai_compatible"], "context": 262144, "maxOutput": "NOT_PUBLISHED", "features": {"streaming": true, "function_calling": true, "vision": true, "thinking_mode": true, "system_prompt": true, "coding_agent": true}, "pricing": {"input": "NOT_PUBLISHED", "output": "NOT_PUBLISHED", "currency": "CNY", "note": "Coding Plan 套餐额度内计费"}, "rate_limits": {"rpm": null, "tpm": null, "note": "Coding Plan 账号档位"}},
        {
            "id": "kimi-k2.7-code",
            "name": "Kimi K2.7 Code",
            "modality": "text(coding)",
            "protocols": ["openai_compatible"],
            "context": 262144,
            "maxOutput": "NOT_PUBLISHED",
            "temp": {"min": "NOT_PUBLISHED", "max": "NOT_PUBLISHED", "default": "NOT_PUBLISHED"},
            "topp": {"min": "NOT_PUBLISHED", "max": "NOT_PUBLISHED", "default": "NOT_PUBLISHED"},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 6.5, "output": 27, "currency": "CNY"},
            "rate_limits": {"rpm": null, "tpm": null, "note": "账号档位"},
            "baseline": {
                "model_id": "kimi-k2.7-code",
                "display_name": "Kimi K2.7 Code",
                "modality": "text(coding)",
                "context_window": {
                    "official_value": "256K",
                    "parsed": 262144,
                    "source": "https://platform.kimi.com/docs/models"
                },
                "features": {
                    "thinking_mode": true,
                    "only_thinking_mode": true,
                    "streaming": true,
                    "system_prompt": true,
                    "coding_agent": true,
                    "tool_calls": true,
                    "json_mode": true,
                    "partial_mode": true,
                    "auto_context_caching": true,
                    "note": "对话与Agent任务"
                },
                "max_output_tokens": "NOT_PUBLISHED(已核实,见verification_notes)",
                "pricing": {
                    "input_cache_hit": 1.3,
                    "input_cache_miss": 6.5,
                    "output": 27,
                    "currency": "CNY",
                    "source": "pricing/chat-k27-code.md"
                },
                "gaps": []
            }
        }, {
            "id": "kimi-k2.7-code-highspeed",
            "name": "Kimi K2.7 Code Highspeed",
            "modality": "text(coding)",
            "protocols": ["openai_compatible"],
            "context": 262144,
            "maxOutput": "NOT_PUBLISHED",
            "temp": {"min": "NOT_PUBLISHED", "max": "NOT_PUBLISHED", "default": "NOT_PUBLISHED"},
            "topp": {"min": "NOT_PUBLISHED", "max": "NOT_PUBLISHED", "default": "NOT_PUBLISHED"},
            "features": {
                "streaming": true,
                "function_calling": null,
                "vision": false,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 13, "output": 54, "currency": "CNY"},
            "rate_limits": {"rpm": null, "tpm": null, "note": "账号档位"},
            "baseline": {
                "model_id": "kimi-k2.7-code-highspeed",
                "display_name": "Kimi K2.7 Code Highspeed",
                "modality": "text(coding)",
                "context_window": {"official_value": "256K", "parsed": 262144},
                "features": {
                    "thinking_mode": true,
                    "only_thinking_mode": true,
                    "streaming": true,
                    "system_prompt": true,
                    "note": "约180 Tokens/s,短上下文可达260 Token/s;效果同k2.7-code更快"
                },
                "max_output_tokens": "NOT_PUBLISHED(已核实,见verification_notes)",
                "pricing": {
                    "input_cache_hit": 2.6,
                    "input_cache_miss": 13,
                    "output": 54,
                    "currency": "CNY",
                    "note": "标准版2倍价",
                    "source": "pricing/chat-k27-code.md"
                },
                "gaps": []
            }
        }, {
            "id": "kimi-k2.6",
            "name": "Kimi K2.6",
            "modality": "text+vision",
            "protocols": ["openai_compatible"],
            "context": 262144,
            "maxOutput": "NOT_PUBLISHED",
            "temp": {"min": "NOT_PUBLISHED", "max": "NOT_PUBLISHED", "default": "NOT_PUBLISHED"},
            "topp": {"min": "NOT_PUBLISHED", "max": "NOT_PUBLISHED", "default": "NOT_PUBLISHED"},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": true,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 6.5, "output": 27, "currency": "CNY"},
            "rate_limits": {"rpm": null, "tpm": null, "note": "账号档位"},
            "baseline": {
                "model_id": "kimi-k2.6",
                "display_name": "Kimi K2.6",
                "modality": "text+vision",
                "context_window": {
                    "official_value": "256K",
                    "parsed": 262144,
                    "source": "https://platform.kimi.com/docs/models"
                },
                "features": {
                    "thinking_mode": true,
                    "non_thinking_mode": true,
                    "streaming": true,
                    "system_prompt": true,
                    "vision": true,
                    "video_input": true,
                    "tool_calls": true,
                    "json_mode": true,
                    "web_search": true,
                    "note": "通用对话/Agent/视觉理解/复杂推理;升级自kimi-thinking-preview"
                },
                "max_output_tokens": "NOT_PUBLISHED(已核实,见verification_notes)",
                "pricing": {
                    "input_cache_hit": 1.1,
                    "input_cache_miss": 6.5,
                    "output": 27,
                    "currency": "CNY",
                    "source": "pricing/chat-k26.md"
                },
                "gaps": []
            }
        }, {
            "id": "kimi-k2.5",
            "name": "Kimi K2.5",
            "modality": "text+image+video",
            "protocols": ["openai_compatible"],
            "context": 262144,
            "maxOutput": "NOT_PUBLISHED",
            "temp": {"min": "NOT_PUBLISHED", "max": "NOT_PUBLISHED", "default": "NOT_PUBLISHED"},
            "topp": {"min": "NOT_PUBLISHED", "max": "NOT_PUBLISHED", "default": "NOT_PUBLISHED"},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": true,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 4, "output": 21, "currency": "CNY"},
            "rate_limits": {"rpm": null, "tpm": null, "note": "账号档位"},
            "baseline": {
                "model_id": "kimi-k2.5",
                "display_name": "Kimi K2.5",
                "modality": "text+image+video",
                "context_window": {"official_value": "256K", "parsed": 262144, "source": "pricing/chat-k25.md"},
                "features": {
                    "thinking_mode": true,
                    "non_thinking_mode": true,
                    "vision": true,
                    "video_input": true,
                    "tool_calls": true,
                    "json_mode": true,
                    "web_search": true,
                    "partial_mode": true,
                    "auto_context_caching": true,
                    "note": "对话与Agent任务,长思考深度推理",
                    "source": "pricing/chat-k25.md"
                },
                "max_output_tokens": "NOT_PUBLISHED(已核实,见verification_notes)",
                "pricing": {
                    "input_cache_hit": 0.7,
                    "input_cache_miss": 4,
                    "output": 21,
                    "currency": "CNY",
                    "source": "pricing/chat-k25.md"
                },
                "gaps": []
            }
        }, {
            "id": "moonshot-v1-8k",
            "name": "Moonshot V1 8K",
            "modality": "text",
            "protocols": ["openai_compatible"],
            "context": 8192,
            "maxOutput": "NOT_PUBLISHED",
            "temp": {"min": 0, "max": 1, "default": 0},
            "topp": {"min": 0, "max": 1, "default": 1},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": false,
                "system_prompt": true
            },
            "pricing": {"input": 2, "output": 10, "currency": "CNY"},
            "rate_limits": {"rpm": null, "tpm": null, "note": "账号档位"},
            "baseline": {
                "model_id": "moonshot-v1-8k",
                "display_name": "Moonshot V1 8K",
                "modality": "text",
                "context_window": {
                    "official_value": "8K",
                    "parsed": 8192,
                    "source": "https://platform.kimi.com/docs/models"
                },
                "note": "V1系列各型号仅最大上下文(输入+输出)不同,效果无差异",
                "pricing": {
                    "input": 2,
                    "output": 10,
                    "currency": "CNY",
                    "source": "pricing/chat-v1.md",
                    "note": "无cache价格"
                },
                "gaps": []
            }
        }, {
            "id": "moonshot-v1-32k",
            "name": "Moonshot V1 32K",
            "modality": "text",
            "protocols": ["openai_compatible"],
            "context": 32768,
            "maxOutput": "NOT_PUBLISHED",
            "temp": {"min": 0, "max": 1, "default": 0},
            "topp": {"min": 0, "max": 1, "default": 1},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": false,
                "system_prompt": true
            },
            "pricing": {"input": 5, "output": 20, "currency": "CNY"},
            "rate_limits": {"rpm": null, "tpm": null, "note": "账号档位"},
            "baseline": {
                "model_id": "moonshot-v1-32k",
                "display_name": "Moonshot V1 32K",
                "modality": "text",
                "context_window": {"official_value": "32K", "parsed": 32768},
                "pricing": {"input": 5, "output": 20, "currency": "CNY"},
                "gaps": []
            }
        }, {
            "id": "moonshot-v1-128k",
            "name": "Moonshot V1 128K",
            "modality": "text",
            "protocols": ["openai_compatible"],
            "context": 131072,
            "maxOutput": "NOT_PUBLISHED",
            "temp": {"min": 0, "max": 1, "default": 0},
            "topp": {"min": 0, "max": 1, "default": 1},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": false,
                "system_prompt": true
            },
            "pricing": {"input": 10, "output": 30, "currency": "CNY"},
            "rate_limits": {"rpm": null, "tpm": null, "note": "账号档位"},
            "baseline": {
                "model_id": "moonshot-v1-128k",
                "display_name": "Moonshot V1 128K",
                "modality": "text",
                "context_window": {"official_value": "128K", "parsed": 131072},
                "pricing": {"input": 10, "output": 30, "currency": "CNY"},
                "gaps": []
            }
        }, {
            "id": "moonshot-v1-8k-vision-preview",
            "name": "Moonshot V1 8K Vision Preview",
            "modality": "text+image",
            "protocols": ["openai_compatible"],
            "context": 8192,
            "maxOutput": "NOT_PUBLISHED",
            "temp": {"min": 0, "max": 1, "default": 0},
            "topp": {"min": 0, "max": 1, "default": 1},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": true,
                "thinking_mode": false,
                "system_prompt": true
            },
            "pricing": {"input": 2, "output": 10, "currency": "CNY"},
            "rate_limits": {"rpm": null, "tpm": null, "note": "账号档位"},
            "baseline": {
                "model_id": "moonshot-v1-8k-vision-preview",
                "display_name": "Moonshot V1 8K Vision Preview",
                "modality": "text+image",
                "context_window": {"official_value": "8K", "parsed": 8192},
                "pricing": {"input": 2, "output": 10, "currency": "CNY"},
                "gaps": []
            }
        }, {
            "id": "moonshot-v1-32k-vision-preview",
            "name": "Moonshot V1 32K Vision Preview",
            "modality": "text+image",
            "protocols": ["openai_compatible"],
            "context": 32768,
            "maxOutput": "NOT_PUBLISHED",
            "temp": {"min": 0, "max": 1, "default": 0},
            "topp": {"min": 0, "max": 1, "default": 1},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": true,
                "thinking_mode": false,
                "system_prompt": true
            },
            "pricing": {"input": 5, "output": 20, "currency": "CNY"},
            "rate_limits": {"rpm": null, "tpm": null, "note": "账号档位"},
            "baseline": {
                "model_id": "moonshot-v1-32k-vision-preview",
                "display_name": "Moonshot V1 32K Vision Preview",
                "modality": "text+image",
                "context_window": {"official_value": "32K", "parsed": 32768},
                "pricing": {"input": 5, "output": 20, "currency": "CNY"},
                "gaps": []
            }
        }, {
            "id": "moonshot-v1-128k-vision-preview",
            "name": "Moonshot V1 128K Vision Preview",
            "modality": "text+image",
            "protocols": ["openai_compatible"],
            "context": 131072,
            "maxOutput": "NOT_PUBLISHED",
            "temp": {"min": 0, "max": 1, "default": 0},
            "topp": {"min": 0, "max": 1, "default": 1},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": true,
                "thinking_mode": false,
                "system_prompt": true
            },
            "pricing": {"input": 10, "output": 30, "currency": "CNY"},
            "rate_limits": {"rpm": null, "tpm": null, "note": "账号档位"},
            "baseline": {
                "model_id": "moonshot-v1-128k-vision-preview",
                "display_name": "Moonshot V1 128K Vision Preview",
                "modality": "text+image",
                "context_window": {"official_value": "128K", "parsed": 131072},
                "pricing": {"input": 10, "output": 30, "currency": "CNY"},
                "gaps": []
            }
        }]
    }, "mimo": {
        "id": "mimo",
        "name": "小米 MiMo (Xiaomi)",
        "api_base_url": {
            "openai_compatible": "https://api.xiaomimimo.com/v1/chat/completions",
            "anthropic": "OPENAI_ONLY(文档仅提供OpenAI兼容端点,无独立Anthropic端点)",
            "auth": ["api-key header: api-key: $MIMO_API_KEY", "Authorization: Bearer $MIMO_API_KEY"]
        },
        "platform_params": {
            "temperature": {
                "mimo_v2_5_pro_and_v2_5": {"range": [0, 1.5], "default": 1},
                "tts_family": {"range": [0, 1.5], "default": 0.6},
                "thinking_mode_note": "思考模式下mimo-v2.5-pro与mimo-v2.5不支持自定义temperature/top_p,强制1.0与0.95",
                "source": "model-hyperparameters.md"
            },
            "top_p": {"range": [0.01, 1], "default": 0.95, "all_models": true, "source": "model-hyperparameters.md"},
            "max_completion_tokens": {
                "mimo_v2_5_pro": {"default": 131072, "range": [1, 131072]},
                "mimo_v2_5": {"default": 32768, "range": [1, 131072]},
                "tts_family": {"default": 8192, "range": [1, 8192]},
                "note": "无max_tokens参数,仅max_completion_tokens",
                "source": "openai-api.md"
            },
            "stream": {"default": false, "note": "SSE", "source": "openai-api.md"},
            "source": "https://mimo.mi.com/static/docs/api/guidance/model-hyperparameters.md"
        },
        "versions": [{
            "id": "mimo-v2.5-pro",
            "name": "MiMo-V2.5-Pro",
            "modality": "text",
            "protocols": ["openai_compatible", "anthropic", "auth"],
            "context": 1000000,
            "maxOutput": 131072,
            "temp": {"default": 1},
            "topp": {"min": 0, "max": 1, "default": 0.95},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 3, "output": 6, "currency": "CNY"},
            "rate_limits": {"rpm": 100, "tpm": 10000000, "concurrency": null, "note": ""},
            "baseline": {
                "model_id": "mimo-v2.5-pro",
                "display_name": "MiMo-V2.5-Pro",
                "modality": "text",
                "context_window": {"official_value": "1M", "parsed": 1000000, "source": "model.md"},
                "max_output_tokens": {
                    "official_value": "128K",
                    "parsed": 131072,
                    "default": 131072,
                    "source": "model.md + openai-api.md"
                },
                "features": {
                    "text_generation": true,
                    "deep_thinking": true,
                    "streaming": true,
                    "function_calling": true,
                    "structured_output": true,
                    "web_search": true,
                    "system_prompt": {
                        "value": true,
                        "note": "OpenAI API页明确支持 system 与 developer role 消息",
                        "source": "openai-api.md"
                    },
                    "best_for": "复杂推理/深度分析/长文档处理"
                },
                "temperature_default": 1,
                "top_p_default": 0.95,
                "pricing": {
                    "domestic_cny_per_million": {"input_cache_hit": 0.025, "input_cache_miss": 3, "output": 6},
                    "overseas_usd_per_million": {"input_cache_hit": 0.0036, "input_cache_miss": 0.435, "output": 0.87},
                    "cache_write": "限时免费",
                    "source": "pay-as-you-go.md"
                },
                "rate_limits": {"rpm": 100, "tpm": 10000000, "source": "rate-limit.md"},
                "benchmark_scores": {
                    "status": "not_published_on_api_platform",
                    "note": "API开放平台未公布数值benchmark;研究论文/博客(mimo.xiaomi.com/#paper)有,但属研究产物非API规格,且为JS渲染 → 基线不放benchmark项"
                },
                "gaps": []
            }
        }, {
            "id": "mimo-v2.5",
            "name": "MiMo-V2.5",
            "modality": "全模态(text+image+audio+video,全模态理解)",
            "protocols": ["openai_compatible", "anthropic", "auth"],
            "context": 1000000,
            "maxOutput": 131072,
            "temp": {"default": 1},
            "topp": {"min": 0, "max": 1, "default": 0.95},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": false,
                "system_prompt": true
            },
            "pricing": {"input": 1, "output": 2, "currency": "CNY"},
            "rate_limits": {"rpm": 100, "tpm": 10000000, "concurrency": null, "note": ""},
            "baseline": {
                "model_id": "mimo-v2.5",
                "display_name": "MiMo-V2.5",
                "modality": "全模态(text+image+audio+video,全模态理解)",
                "context_window": {"official_value": "1M", "parsed": 1000000, "source": "model.md"},
                "max_output_tokens": {
                    "official_value": "128K",
                    "parsed": 131072,
                    "default": 32768,
                    "source": "model.md + openai-api.md"
                },
                "features": {
                    "text_generation": true,
                    "full_modal_understanding": true,
                    "deep_thinking": true,
                    "streaming": true,
                    "function_calling": true,
                    "structured_output": true,
                    "web_search": true,
                    "system_prompt": {
                        "value": true,
                        "note": "OpenAI API页明确支持 system 与 developer role 消息",
                        "source": "openai-api.md"
                    },
                    "best_for": "图像/音频/视频内容理解"
                },
                "temperature_default": 1,
                "top_p_default": 0.95,
                "max_completion_tokens_default": 32768,
                "pricing": {
                    "domestic_cny_per_million": {"input_cache_hit": 0.02, "input_cache_miss": 1, "output": 2},
                    "overseas_usd_per_million": {"input_cache_hit": 0.0028, "input_cache_miss": 0.14, "output": 0.28},
                    "cache_write": "限时免费",
                    "source": "pay-as-you-go.md"
                },
                "rate_limits": {"rpm": 100, "tpm": 10000000, "source": "rate-limit.md"},
                "benchmark_scores": {
                    "status": "not_published_on_api_platform",
                    "note": "同v2.5-pro,API平台未公布;研究论文有"
                },
                "gaps": []
            }
        }, {
            "id": "mimo-v2.5-asr",
            "name": "MiMo-V2.5-ASR",
            "modality": "audio(语音转文本,中英)",
            "protocols": ["openai_compatible", "anthropic", "auth"],
            "context": 8192,
            "maxOutput": 2000,
            "temp": {"default": null},
            "topp": {"min": 0.01, "max": 1, "default": 0.95},
            "features": {
                "streaming": false,
                "function_calling": false,
                "vision": false,
                "thinking_mode": false,
                "system_prompt": false
            },
            "pricing": {"currency": "CNY"},
            "rate_limits": {"rpm": 100, "tpm": 10000, "concurrency": null, "note": ""},
            "baseline": {
                "model_id": "mimo-v2.5-asr",
                "display_name": "MiMo-V2.5-ASR",
                "modality": "audio(语音转文本,中英)",
                "context_window": {"official_value": "8K", "parsed": 8192},
                "max_output_tokens": {"official_value": "2K", "parsed": 2000},
                "features": {"speech_recognition": true, "languages": "中英"},
                "pricing": {
                    "domestic": "¥0.5/hour",
                    "overseas": "$0.074/hour",
                    "note": "按时长计费,精确到秒,折算小时",
                    "source": "pay-as-you-go.md"
                },
                "rate_limits": {"rpm": 100, "tpm": 10000, "source": "rate-limit.md"},
                "gaps": ["非对话模型,对齐验证可跳过"]
            }
        }, {
            "id": "mimo-v2.5-tts",
            "name": "MiMo-V2.5-TTS",
            "modality": "text-to-audio(标准预设音色)",
            "protocols": ["openai_compatible", "anthropic", "auth"],
            "context": 8192,
            "maxOutput": 8192,
            "temp": {"default": 0.6},
            "topp": {"min": 0.01, "max": 1, "default": 0.95},
            "features": {
                "streaming": false,
                "function_calling": false,
                "vision": false,
                "thinking_mode": false,
                "system_prompt": false
            },
            "pricing": {"currency": "CNY"},
            "rate_limits": {"rpm": 100, "tpm": 10000000, "concurrency": null, "note": ""},
            "baseline": {
                "model_id": "mimo-v2.5-tts",
                "display_name": "MiMo-V2.5-TTS",
                "modality": "text-to-audio(标准预设音色)",
                "context_window": {"official_value": "8K", "parsed": 8192},
                "max_output_tokens": {"official_value": "8K", "parsed": 8192, "default": 8192, "range": [1, 8192]},
                "temperature_default": 0.6,
                "pricing": {"status": "限时免费", "domestic": "免费", "overseas": "免费", "source": "pay-as-you-go.md"},
                "rate_limits": {"rpm": 100, "tpm": 10000000},
                "gaps": ["非对话模型"]
            }
        }, {
            "id": "mimo-v2.5-tts-voiceclone",
            "name": "MiMo-V2.5-TTS-VoiceClone",
            "modality": "text-to-audio(音色克隆,上传音频样本)",
            "protocols": ["openai_compatible", "anthropic", "auth"],
            "context": 8192,
            "maxOutput": 8192,
            "temp": {"default": 0.6},
            "topp": {"min": 0.01, "max": 1, "default": 0.95},
            "features": {
                "streaming": false,
                "function_calling": false,
                "vision": false,
                "thinking_mode": false,
                "system_prompt": false
            },
            "pricing": {"currency": "CNY"},
            "rate_limits": {"rpm": 100, "tpm": 10000000, "concurrency": null, "note": ""},
            "baseline": {
                "model_id": "mimo-v2.5-tts-voiceclone",
                "display_name": "MiMo-V2.5-TTS-VoiceClone",
                "modality": "text-to-audio(音色克隆,上传音频样本)",
                "context_window": {"official_value": "8K", "parsed": 8192},
                "max_output_tokens": {"official_value": "8K", "parsed": 8192},
                "temperature_default": 0.6,
                "pricing": {"status": "限时免费"},
                "rate_limits": {"rpm": 100, "tpm": 10000000}
            }
        }, {
            "id": "mimo-v2.5-tts-voicedesign",
            "name": "MiMo-V2.5-TTS-VoiceDesign",
            "modality": "text-to-audio(自定义音色设计)",
            "protocols": ["openai_compatible", "anthropic", "auth"],
            "context": 8192,
            "maxOutput": 8192,
            "temp": {"default": 0.6},
            "topp": {"min": 0.01, "max": 1, "default": 0.95},
            "features": {
                "streaming": false,
                "function_calling": false,
                "vision": false,
                "thinking_mode": false,
                "system_prompt": false
            },
            "pricing": {"currency": "CNY"},
            "rate_limits": {"rpm": 100, "tpm": 10000000, "concurrency": null, "note": ""},
            "baseline": {
                "model_id": "mimo-v2.5-tts-voicedesign",
                "display_name": "MiMo-V2.5-TTS-VoiceDesign",
                "modality": "text-to-audio(自定义音色设计)",
                "context_window": {"official_value": "8K", "parsed": 8192},
                "max_output_tokens": {"official_value": "8K", "parsed": 8192},
                "temperature_default": 0.6,
                "pricing": {"status": "限时免费"},
                "rate_limits": {"rpm": 100, "tpm": 10000000}
            }
        }]
    }, "minimax": {
        "id": "minimax",
        "name": "MiniMax",
        "api_base_url": {
            "anthropic_recommended": "https://api.minimaxi.com/anthropic",
            "openai_compatible": "https://api.minimaxi.com/v1"
        },
        "platform_params": {
            "temperature": {"min": 0, "max": 2, "default": 1, "source": "openapi-chat-openai.json"},
            "top_p": {"min": 0, "max": 1, "default_m3": 0.95, "default_m2x": 0.9, "source": "openapi-chat-openai.json"},
            "max_completion_tokens": {
                "m3": {"recommended": 131072, "max": 524288},
                "m2x": {"recommended": 65536, "max": 204800},
                "source": "openapi-chat-openai.json"
            },
            "max_tokens": {"status": "deprecated", "note": "用max_completion_tokens替代"},
            "service_tier": {"values": ["standard", "priority"], "default": "standard", "note": "priority=标准价1.5倍"},
            "thinking": {
                "type_values": ["disabled", "adaptive"],
                "default": "adaptive",
                "note": "M2.x始终开启思考,不可disable",
                "source": "openapi-chat-openai.json"
            },
            "reasoning_split": {"type": "boolean", "note": "拆分reasoning_content与reasoning_details"},
            "stream": {"default": false},
            "stream_options_include_usage": {"default": false},
            "tools": {"type": "function", "note": "工具调用"}
        },
        "versions": [{
            "id": "MiniMax-M4",
            "name": "MiniMax-M4",
            "modality": "原生多模态(text+image+video)",
            "protocols": ["anthropic_recommended", "openai_compatible"],
            "context": 1000000,
            "maxOutput": "NOT_PUBLISHED",
            "temp": {"min": 0, "max": 2, "default": 1},
            "topp": {"min": 0, "max": 1, "default": 0.95},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": true,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 5, "output": 20, "cache_hit": 0.3, "currency": "CNY"},
            "rate_limits": {"rpm": 500, "tpm": 20000000, "concurrency": null, "note": ""},
            "baseline": {
                "model_id": "MiniMax-M4",
                "display_name": "MiniMax-M4",
                "modality": "原生多模态(text+image+video)",
                "context_window": {"official_value": "1M", "parsed": 1000000, "source": "https://platform.minimax.io/docs/guides/text-generation"},
                "note": "2.74T 参数旗舰，思考强制开启不可关闭；用 reasoning_effort 调 low/medium/high/xhigh/max，默认 max",
                "features": {"streaming": {"value": true}, "function_calling": {"value": true}, "vision": {"value": true}, "thinking_mode": {"value": true}, "system_prompt": {"value": true}},
                "max_output_tokens": "NOT_PUBLISHED",
                "pricing_cny_per_million": {"input": 5, "output": 20, "cache_hit": 0.3},
                "rate_limits": {"rpm": 500, "tpm": 20000000},
                "gaps": ["max_output_tokens"]
            }
        }, {
            "id": "MiniMax-M3",
            "name": "MiniMax-M3",
            "modality": "原生多模态(text+image+video)",
            "protocols": ["anthropic_recommended", "openai_compatible"],
            "context": 1000000,
            "maxOutput": 131072,
            "temp": {"min": 0, "max": 2, "default": 1},
            "topp": {"min": 0, "max": 1, "default": 0.95},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": true,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 2.1, "output": 8.4, "cache_hit": 0.42, "currency": "CNY"},
            "rate_limits": {"rpm": 200, "tpm": 10000000, "concurrency": null, "note": ""},
            "baseline": {
                "model_id": "MiniMax-M3",
                "display_name": "MiniMax-M3",
                "modality": "原生多模态(text+image+video)",
                "context_window": {"official_value": "1M", "parsed": 1000000, "source": "text-generation.md"},
                "max_completion_tokens": {"recommended": 131072, "max": 524288},
                "top_p_default": 0.95,
                "features": {
                    "function_calling": true,
                    "vision": {"value": true, "note": "image_url + video_url"},
                    "streaming": true,
                    "thinking_mode": {"value": true, "note": "thinking块 + interleaved thinking(Anthropic API)"},
                    "agent_reasoning": true,
                    "code": true
                },
                "pricing_cny_per_million": {
                    "standard": {
                        "le_512k_input": {
                            "input": 2.1,
                            "output": 8.4,
                            "cache_read": 0.42,
                            "note": "永久五折,原价4.20/16.80/0.84"
                        },
                        "gt_512k_input": {
                            "input": 4.2,
                            "output": 16.8,
                            "cache_read": 0.84,
                            "note": "原价8.40/33.60/1.68"
                        }
                    }, "priority": {"note": "标准价1.5倍"}, "source": "pricing-paygo.md"
                },
                "rate_limits": {
                    "free": {"rpm": 20, "tpm": 1000000},
                    "paid": {"rpm": 200, "tpm": 10000000},
                    "source": "rate-limits.md"
                },
                "benchmark_scores": {"status": "not_published"},
                "gaps": ["system_prompt显式", "benchmark(官网未公布)"]
            }
        }, {
            "id": "MiniMax-M3.1-Flash",
            "name": "MiniMax-M3.1-Flash",
            "modality": "原生多模态(text+image+video)",
            "protocols": ["anthropic_recommended", "openai_compatible"],
            "context": 1000000,
            "maxOutput": 131072,
            "temp": {"min": 0, "max": 2, "default": 1},
            "topp": {"min": 0, "max": 1, "default": 0.95},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": true,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": "NOT_PUBLISHED", "output": "NOT_PUBLISHED", "currency": "CNY", "note": "Token Plan 套餐额度内计费"},
            "rate_limits": {"rpm": null, "tpm": null, "concurrency": null, "note": "Token Plan 账号档位"},
            "baseline": {
                "model_id": "MiniMax-M3.1-Flash",
                "display_name": "MiniMax-M3.1-Flash",
                "modality": "原生多模态(text+image+video)",
                "context_window": {"official_value": "1M", "parsed": 1000000, "source": "https://platform.minimaxi.com/docs/faq/models"},
                "note": "Frontier Coding 模型，思考深度可调；M2.5/M2.7 请求自 2026-10-19 起统一路由到本模型",
                "features": {"streaming": {"value": true}, "function_calling": {"value": true}, "vision": {"value": true}, "thinking_mode": {"value": true}, "system_prompt": {"value": true}},
                "max_output_tokens": "NOT_PUBLISHED",
                "pricing_cny_per_million": null,
                "rate_limits": null,
                "gaps": ["pricing(未列出)", "rate_limits", "benchmark"]
            }
        }]
    }, "zhipu": {
        "id": "zhipu",
        "name": "智谱 / Zhipu (BigModel)",
        "api_base_url": {
            "openai_compatible": "https://open.bigmodel.cn/api/coding/paas/v4",
            "anthropic": "https://open.bigmodel.cn/api/anthropic",
            "responses": "https://open.bigmodel.cn/api/v1"
        },
        "platform_params": {
            "temperature": {"range": [0, 1], "precision": "2位小数", "source": "对话补全.md"},
            "top_p": {"range": [0.01, 1], "precision": "2位小数", "source": "对话补全.md"},
            "max_tokens": {"min": 1, "max_by_family": "见各模型", "example": 1024, "source": "对话补全.md"},
            "stream": {"default": false},
            "do_sample": {"default": true, "note": "false时temperature与top_p被忽略", "source": "对话补全.md"},
            "response_format": {"values": ["text", "json_object"], "note": "仅文本模型"},
            "tools": {"max_functions": 128, "note": "GLM-4系列支持全部工具类型;GLM-4.5支持web_search与retrieval"}
        },
        "versions": [
        {"id": "glm-5.4", "name": "GLM-5.4", "modality": "text(coding)", "protocols": ["openai_compatible", "anthropic", "responses"], "context": 1000000, "maxOutput": 131072, "features": {"streaming": true, "function_calling": true, "vision": true, "thinking_mode": true, "system_prompt": true, "coding_agent": true}, "pricing": {"input": "NOT_PUBLISHED", "output": "NOT_PUBLISHED", "currency": "CNY", "note": "GLM Coding Plan 套餐额度内计费"}, "rate_limits": {"rpm": null, "tpm": null, "note": "Coding Plan 套餐等级"}},
        {"id": "glm-5.3", "name": "GLM-5.3", "modality": "text(coding)", "protocols": ["openai_compatible", "anthropic", "responses"], "context": 1000000, "maxOutput": 131072, "features": {"streaming": true, "function_calling": true, "vision": false, "thinking_mode": true, "system_prompt": true, "coding_agent": true}, "pricing": {"input": "NOT_PUBLISHED", "output": "NOT_PUBLISHED", "currency": "CNY", "note": "GLM Coding Plan 套餐额度内计费"}, "rate_limits": {"rpm": null, "tpm": null, "note": "Coding Plan 套餐等级"}},
        {"id": "glm-5.3-flash", "name": "GLM-5.3-Flash", "modality": "text(coding)", "protocols": ["openai_compatible", "anthropic", "responses"], "context": 1000000, "maxOutput": 131072, "features": {"streaming": true, "function_calling": true, "vision": true, "thinking_mode": true, "system_prompt": true, "coding_agent": true}, "pricing": {"input": "NOT_PUBLISHED", "output": "NOT_PUBLISHED", "currency": "CNY", "note": "GLM Coding Plan 套餐额度内计费"}, "rate_limits": {"rpm": null, "tpm": null, "note": "Coding Plan 套餐等级"}},
        {
            "id": "glm-5.2",
            "name": "GLM-5.2",
            "modality": "text",
            "protocols": ["openai"],
            "context": 1000000,
            "maxOutput": 131072,
            "temp": {"min": 0, "max": 1, "default": 1},
            "topp": {"min": 0, "max": 1, "default": 0.95},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 8, "output": 28, "cache_hit": 2, "currency": "CNY"},
            "rate_limits": {
                "rpm": null,
                "tpm": null,
                "concurrency": 10,
                "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
            },
            "baseline": {
                "model_id": "glm-5.2",
                "model_id_confirmed": true,
                "display_name": "GLM-5.2",
                "tier": "旗舰",
                "modality": "text",
                "context_window": {"official_value": "1M tokens", "parsed": 1000000, "source": "glm-5.2.md"},
                "max_output_tokens": {"official_value": "128K tokens", "parsed": 131072, "source": "glm-5.2.md"},
                "features": {
                    "function_calling": {"value": true, "source": "glm-5.2.md"},
                    "vision": {"value": false, "note": "仅文本输入"},
                    "streaming": {"value": true},
                    "system_prompt": {"value": true},
                    "thinking_mode": {"value": true, "note": "自动决定是否思考"},
                    "structured_output": {"value": true},
                    "context_caching": {"value": true},
                    "mcp": {"value": true}
                },
                "temperature_default": 1,
                "top_p_default": 0.95,
                "max_tokens_max": 131072,
                "reasoning_effort": {
                    "supported": true,
                    "note": "仅GLM-5.2支持;默认max;none/minimal关闭思考,low/medium→high,xhigh→max",
                    "source": "对话补全.md"
                },
                "tool_stream": {"supported": true, "default": false},
                "pricing_cny_per_million": {
                    "tiered_by_input": [{
                        "input_band": "单一价(1M上下文)",
                        "input": 8,
                        "output": 28,
                        "cache_hit": 2
                    }], "cache_storage": "限时免费", "source": "open.bigmodel.cn/pricing bundle"
                },
                "benchmark_scores": {"official_value": "开源SOTA能力(定性,无数值)", "source": "model-overview"},
                "rate_limits": {
                    "concurrency": 10,
                    "type": "并发数(在途请求数)",
                    "source": "智谱控制台 rate-limits(用户登录提供,2026-07-16)",
                    "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
                }
            }
        }, {
            "id": "glm-5.1",
            "name": "GLM-5.1",
            "modality": "text",
            "protocols": ["openai"],
            "context": 204800,
            "maxOutput": 131072,
            "temp": {"min": 0, "max": 1, "default": 1},
            "topp": {"min": 0, "max": 1, "default": 0.95},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 6, "output": 24, "cache_hit": 1.3, "currency": "CNY"},
            "rate_limits": {
                "rpm": null,
                "tpm": null,
                "concurrency": 10,
                "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
            },
            "baseline": {
                "model_id": "glm-5.1",
                "model_id_confirmed": true,
                "display_name": "GLM-5.1",
                "modality": "text",
                "context_window": {"official_value": "200K tokens", "parsed": 204800, "source": "model-overview"},
                "max_output_tokens": {"official_value": "128K tokens", "parsed": 131072, "source": "model-overview"},
                "temperature_default": 1,
                "top_p_default": 0.95,
                "max_tokens_max": 131072,
                "thinking_mode": {"value": true, "note": "自动决定是否思考"},
                "tool_stream": {"supported": true, "default": false},
                "pricing_cny_per_million": {
                    "tiered_by_input_k": [{
                        "input_band": "[0, 32)K",
                        "input": 6,
                        "output": 24,
                        "cache_hit": 1.3
                    }, {"input_band": "[32+)K", "input": 8, "output": 28, "cache_hit": 2}],
                    "cache_storage": "限时免费",
                    "source": "open.bigmodel.cn/pricing bundle"
                },
                "benchmark_scores": {"official_value": "Coding能力对齐Claude Opus 4.6(定性)"},
                "rate_limits": {
                    "concurrency": 10,
                    "type": "并发数(在途请求数)",
                    "source": "智谱控制台 rate-limits(用户登录提供,2026-07-16)",
                    "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
                }
            }
        }, {
            "id": "glm-5-turbo",
            "name": "GLM-5-Turbo",
            "modality": "text",
            "protocols": ["openai"],
            "context": 204800,
            "maxOutput": 131072,
            "temp": {"min": 0, "max": 1, "default": 1},
            "topp": {"min": 0, "max": 1, "default": 0.95},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 5, "output": 22, "cache_hit": 1.2, "currency": "CNY"},
            "rate_limits": {
                "rpm": null,
                "tpm": null,
                "concurrency": 1,
                "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
            },
            "baseline": {
                "model_id": "glm-5-turbo",
                "model_id_confirmed": true,
                "display_name": "GLM-5-Turbo",
                "modality": "text",
                "context_window": {"official_value": "200K tokens", "parsed": 204800},
                "max_output_tokens": {"official_value": "128K tokens", "parsed": 131072},
                "temperature_default": 1,
                "top_p_default": 0.95,
                "max_tokens_max": 131072,
                "thinking_mode": {"value": true, "note": "自动决定是否思考"},
                "tool_stream": {"supported": true, "default": false},
                "pricing_cny_per_million": {
                    "tiered_by_input_k": [{
                        "input_band": "[0, 32)K",
                        "input": 5,
                        "output": 22,
                        "cache_hit": 1.2
                    }, {"input_band": "[32+)K", "input": 7, "output": 26, "cache_hit": 1.8}],
                    "cache_storage": "限时免费",
                    "decode_label": "40-60(缓存加速比)",
                    "source": "open.bigmodel.cn/pricing bundle"
                },
                "rate_limits": {
                    "concurrency": 1,
                    "type": "并发数(在途请求数)",
                    "source": "智谱控制台 rate-limits(用户登录提供,2026-07-16)",
                    "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
                }
            }
        }, {
            "id": "glm-5",
            "name": "GLM-5",
            "modality": "text",
            "protocols": ["openai"],
            "context": 204800,
            "maxOutput": 131072,
            "temp": {"min": 0, "max": 1, "default": 1},
            "topp": {"min": 0, "max": 1, "default": 0.95},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 4, "output": 18, "cache_hit": 1, "currency": "CNY"},
            "rate_limits": {
                "rpm": null,
                "tpm": null,
                "concurrency": 2,
                "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
            },
            "baseline": {
                "model_id": "glm-5",
                "model_id_confirmed": true,
                "display_name": "GLM-5",
                "modality": "text",
                "context_window": {"official_value": "200K tokens", "parsed": 204800},
                "max_output_tokens": {"official_value": "128K tokens", "parsed": 131072},
                "temperature_default": 1,
                "top_p_default": 0.95,
                "max_tokens_max": 131072,
                "thinking_mode": {"value": true, "note": "自动决定是否思考"},
                "tool_stream": {"supported": true, "default": false},
                "pricing_cny_per_million": {
                    "tiered_by_input_k": [{
                        "input_band": "[0, 32)K",
                        "input": 4,
                        "output": 18,
                        "cache_hit": 1
                    }, {"input_band": "[32+)K", "input": 6, "output": 22, "cache_hit": 1.5}],
                    "cache_storage": "限时免费",
                    "decode_label": "30-50(缓存加速比)",
                    "source": "open.bigmodel.cn/pricing bundle"
                },
                "benchmark_scores": {"official_value": "编程能力对齐Claude Opus 4.5(定性)"},
                "rate_limits": {
                    "concurrency": 2,
                    "type": "并发数(在途请求数)",
                    "source": "智谱控制台 rate-limits(用户登录提供,2026-07-16)",
                    "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
                }
            }
        }, {
            "id": "glm-4.7",
            "name": "GLM-4.7",
            "modality": "text",
            "protocols": ["openai"],
            "context": 204800,
            "maxOutput": 131072,
            "temp": {"min": 0, "max": 1, "default": 1},
            "topp": {"min": 0, "max": 1, "default": 0.95},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 2, "output": 8, "cache_hit": 0.4, "currency": "CNY"},
            "rate_limits": {
                "rpm": null,
                "tpm": null,
                "concurrency": 2,
                "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
            },
            "baseline": {
                "model_id": "glm-4.7",
                "model_id_confirmed": true,
                "display_name": "GLM-4.7",
                "modality": "text",
                "context_window": {"official_value": "200K tokens", "parsed": 204800},
                "max_output_tokens": {"official_value": "128K tokens", "parsed": 131072},
                "temperature_default": 1,
                "top_p_default": 0.95,
                "max_tokens_max": 131072,
                "thinking_mode": {"value": true, "note": "强制思考"},
                "tool_stream": {"supported": true, "default": false},
                "pricing_cny_per_million": {
                    "tiered_by_input_and_output_k": [{
                        "input_band": "[0, 32)K",
                        "output_band": "[0, 0.2)M",
                        "input": 2,
                        "output": 8,
                        "cache_hit": 0.4
                    }, {
                        "input_band": "[0, 32)K",
                        "output_band": "[0.2+)M",
                        "input": 3,
                        "output": 14,
                        "cache_hit": 0.6
                    }, {"input_band": "[32, 200)K", "input": 4, "output": 16, "cache_hit": 0.8}],
                    "cache_storage": "限时免费",
                    "decode_label": "30-50(缓存加速比)",
                    "source": "open.bigmodel.cn/pricing bundle"
                },
                "rate_limits": {
                    "concurrency": 2,
                    "type": "并发数(在途请求数)",
                    "source": "智谱控制台 rate-limits(用户登录提供,2026-07-16)",
                    "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
                }
            }
        }, {
            "id": "glm-4.6",
            "name": "GLM-4.6",
            "modality": "text",
            "protocols": ["openai"],
            "context": 204800,
            "maxOutput": 131072,
            "temp": {"min": 0, "max": 1, "default": 1},
            "topp": {"min": 0, "max": 1, "default": 0.95},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": false,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"currency": "CNY"},
            "rate_limits": {
                "rpm": null,
                "tpm": null,
                "concurrency": 3,
                "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
            },
            "baseline": {
                "model_id": "glm-4.6",
                "model_id_confirmed": true,
                "display_name": "GLM-4.6",
                "modality": "text",
                "context_window": {"official_value": "200K tokens", "parsed": 204800},
                "max_output_tokens": {"official_value": "128K tokens", "parsed": 131072},
                "temperature_default": 1,
                "top_p_default": 0.95,
                "max_tokens_max": 131072,
                "thinking_mode": {"value": true, "note": "自动决定是否思考"},
                "tool_stream": {"supported": true, "default": false},
                "function_calling": {"value": true, "note": "sceneType=MOE_TOOLS(平台能力API确认支持工具调用)"},
                "pricing_cny_per_million": {
                    "status": "NOT_ON_PUBLIC_PRICING_PAGE",
                    "finding": "公开价格页(open.bigmodel.cn/pricing bundle)无文本GLM-4.6价格行,也非免费模型;平台能力API(getAiModelListForFlow)标其为settlementType=TOKENS付费模型",
                    "note": "需登录智谱控制台查看实际价格;或确认GLM-4.6文本是否已被GLM-4.7取代",
                    "source": "open.bigmodel.cn/pricing bundle 全表核对(0次出现)",
                    "gaps": ["price(公开页未列,需控制台登录)"]
                },
                "rate_limits": {
                    "concurrency": 3,
                    "type": "并发数(在途请求数)",
                    "source": "智谱控制台 rate-limits(用户登录提供,2026-07-16)",
                    "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
                }
            }
        }, {
            "id": "glm-5v-turbo",
            "name": "GLM-5V-Turbo",
            "modality": "vision",
            "protocols": ["openai"],
            "context": 204800,
            "maxOutput": 131072,
            "temp": {"min": 0, "max": 1, "default": 0.8},
            "topp": {"min": 0, "max": 1, "default": 0.6},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": true,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 5, "output": 22, "cache_hit": 1.2, "currency": "CNY"},
            "rate_limits": {
                "rpm": null,
                "tpm": null,
                "concurrency": 1,
                "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
            },
            "baseline": {
                "model_id": "glm-5v-turbo",
                "model_id_confirmed": true,
                "display_name": "GLM-5V-Turbo",
                "modality": "vision",
                "tier_note": "智谱首个多模态Agent基座模型,视觉编程与复杂任务;支持图像/视频/文本/文件多模态输入",
                "context_window": {"official_value": "200K tokens", "parsed": 204800},
                "max_output_tokens": {"official_value": "128K tokens", "parsed": 131072},
                "temperature_default": 0.8,
                "top_p_default": 0.6,
                "max_tokens_max": 131072,
                "features": {
                    "vision": true,
                    "input_model1": "图片、视频",
                    "input_model2": "文件、文本",
                    "function_calling": {"value": true, "note": "适配Agent工作流"}
                },
                "pricing_cny_per_million": {
                    "tiered_by_input_k": [{
                        "input_band": "[0, 32)K",
                        "input": 5,
                        "output": 22,
                        "cache_hit": 1.2
                    }, {"input_band": "[32+)K", "input": 7, "output": 26, "cache_hit": 1.8}],
                    "cache_storage": "限时免费",
                    "decode_label": "30-50(缓存加速比)",
                    "source": "open.bigmodel.cn/pricing bundle"
                },
                "rate_limits": {
                    "concurrency": 1,
                    "type": "并发数(在途请求数)",
                    "source": "智谱控制台 rate-limits(用户登录提供,2026-07-16)",
                    "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
                }
            }
        }, {
            "id": "glm-4.6v",
            "name": "GLM-4.6V",
            "modality": "vision",
            "protocols": ["openai"],
            "context": 131072,
            "maxOutput": 32768,
            "temp": {"min": 0, "max": 1, "default": 0.8},
            "topp": {"min": 0, "max": 1, "default": 0.6},
            "features": {
                "streaming": true,
                "function_calling": true,
                "vision": true,
                "thinking_mode": true,
                "system_prompt": true
            },
            "pricing": {"input": 1, "output": 3, "cache_hit": 0.2, "currency": "CNY"},
            "rate_limits": {
                "rpm": null,
                "tpm": null,
                "concurrency": 10,
                "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
            },
            "baseline": {
                "model_id": "glm-4.6v",
                "model_id_confirmed": true,
                "display_name": "GLM-4.6V",
                "modality": "vision",
                "context_window": {"official_value": "128K tokens", "parsed": 131072},
                "max_output_tokens": {"official_value": "32K tokens", "parsed": 32768},
                "temperature_default": 0.8,
                "top_p_default": 0.6,
                "max_tokens_max": 32768,
                "features": {"vision": true, "function_calling": {"value": true, "note": "页面明确'原生支持工具调用'"}},
                "pricing_cny_per_million": {
                    "tiered_by_input_k": [{
                        "input_band": "[0, 32)K",
                        "input": 1,
                        "output": 3,
                        "cache_hit": 0.2
                    }, {"input_band": "[32, 128)K", "input": 2, "output": 6, "cache_hit": 0.4}],
                    "cache_storage": "限时免费",
                    "decode_label": "30-50(缓存加速比)",
                    "source": "open.bigmodel.cn/pricing bundle"
                },
                "gaps": [],
                "rate_limits": {
                    "concurrency": 10,
                    "type": "并发数(在途请求数)",
                    "source": "智谱控制台 rate-limits(用户登录提供,2026-07-16)",
                    "note": "随用户权益等级变化;GLM Coding套餐用户以套餐权益为准"
                }
            }
        }]
    }
};
const PLAN = [{
    "id": "spec_text_io",
    "group": "Specifications",
    "description": "Text input and output",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_text_io",
    "priority": "P0",
    "requirement": "返回内容正确性：content 非空、无异常并匹配指令",
    "expected": "HTTP 200 且响应内容包含 SPEC_TEXT_OK → PASS；缺失哨兵 → FAIL。",
    "source": "info.text",
    "name": "文本输入 / 输出（Text I/O）",
    "desc": "发送一条要求模型精确回复哨兵 SPEC_TEXT_OK 的纯文本请求，验证文本输入/输出通路。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "spec_context_window",
    "group": "Specifications",
    "description": "Context-window acceptance with measured API usage",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_context",
    "priority": "P0",
    "requirement": "最大上下文窗口：窗口内接受，full 档记录越界观察",
    "expected": "HTTP 200 且响应含 CONTEXT_OK → PASS；接受但无哨兵 → INCONCLUSIVE；请求失败 → FAIL。",
    "source": "info.text",
    "name": "上下文窗口（Context Window）",
    "desc": "构造接近上下文窗口规模的超长提示（smoke≈4K / standard≈64K / full≈999K 生成单元），以 API 返回的 prompt_tokens 为准；full 档额外发约 1.01M 越界观测。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "spec_max_output_parameter",
    "group": "Specifications",
    "description": "Documented max_tokens output-limit parameter acceptance",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_max_output_parameter",
    "priority": "P0",
    "requirement": "控制输出长度：max_tokens 支持情况与原厂一致",
    "expected": "HTTP 200 且返回非空内容 → PASS；否则 FAIL。（仅验证参数被接受，不等于真生成到上限）",
    "source": "info.text",
    "name": "最大输出参数（Max Output）",
    "desc": "以模型声明的最大输出上限作为 max_tokens 发请求，验证该参数被接受；full 档额外用 max+1 做越界边界观测。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "spec_max_completion_tokens_parameter",
    "group": "Specifications",
    "description": "max_completion_tokens output-limit parameter acceptance",
    "profiles": ["full", "standard"],
    "run": "test_max_completion_tokens_parameter",
    "priority": "P0",
    "requirement": "控制输出长度：max_completion_tokens 支持情况与原厂一致",
    "expected": "OpenAI 协议下 HTTP 200 且返回哨兵 → PASS；Anthropic 协议 → SKIP；否则 FAIL。",
    "source": "info.text",
    "name": "最大输出参数（max_completion_tokens）",
    "desc": "在 OpenAI-compatible Chat Completions 中使用 max_completion_tokens 控制输出长度，验证该参数是否按原厂语义被接受。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "spec_output_generation",
    "group": "Specifications",
    "description": "Measured output generation probe",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_output_generation",
    "priority": "P0",
    "requirement": "最大输出：区分参数接受和真实生成能力",
    "expected": "completion_tokens ≥ 阈值 → PASS；产出不足 → INCONCLUSIVE；请求失败 → FAIL。",
    "source": "info.text",
    "name": "最大输出 · 实际生成（Max Output）",
    "desc": "实际生成探测（smoke 512 / standard 4096 / full 8192 tokens），按 completion_tokens 度量真实产出量。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "spec_parameter_boundaries",
    "group": "Specifications",
    "description": "Documented parameter boundaries",
    "profiles": ["full", "standard"],
    "run": "test_parameter_boundaries",
    "priority": "P0",
    "requirement": "参数边界：最小 token、temperature 0/1 等边界",
    "expected": "三个边界请求均 HTTP 200 → PASS；任一失败 → FAIL。",
    "source": "info.text",
    "name": "请求参数边界（Parameters）",
    "desc": "探测文档化的参数边界：max_tokens=1、temperature=0、temperature=1 三种取值。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "spec_invalid_request_errors",
    "group": "Specifications",
    "description": "Invalid request and non-retryable error classification",
    "profiles": ["full", "standard"],
    "run": "test_invalid_request_errors",
    "priority": "P0",
    "requirement": "错误信息返回：400 类参数错误分类、不可重试",
    "expected": "返回 4xx 且标准化为 invalid_request/not_found、retryable=false → PASS；否则 INCONCLUSIVE。",
    "source": "info.text",
    "name": "错误信息返回（Invalid Request）",
    "desc": "发送空 messages、空 content、缺失必要 schema 的工具定义等非法请求，验证错误分类和不可重试策略。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "sec_auth_security",
    "group": "Specifications",
    "description": "Authentication rejection and redaction",
    "profiles": ["full", "standard"],
    "run": "test_auth_security",
    "priority": "P0",
    "requirement": "鉴权与安全：未传/错误 API Key 拒绝，鉴权信息不落盘",
    "expected": "返回 401/403 且 request.json 中鉴权字段为 [REDACTED] → PASS；否则 FAIL。",
    "source": "info.text",
    "name": "鉴权与安全（Authentication）",
    "desc": "分别使用空 Key 和随机错误 Key 发请求，验证鉴权失败和落盘请求脱敏。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "spec_usage_structure",
    "group": "Specifications",
    "profiles": ["full", "smoke", "standard"],
    "priority": "P0",
    "name": "Usage 返回结构体",
    "desc": "发送一次非流式思考样本，检查 Usage 字段、类型及 Token 恒等式，并对比同模型同协议的原厂和网关。",
    "expected": "字段及恒等式符合协议和适用基准。"
}, {
    "id": "obs_usage_and_status_fields",
    "group": "Specifications",
    "description": "Usage, latency and response-state observability",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_usage_observability",
    "priority": "P0",
    "requirement": "线上观测覆盖率：usage、latency、status、finish_reason、retry 等字段",
    "expected": "HTTP 200，standard_status=success，usage 与观测字段齐全 → PASS；否则 FAIL。",
    "source": "info.text",
    "name": "线上观测字段（Observability）",
    "desc": "执行一次短请求，检查 metrics 中是否记录 model、endpoint、status、usage、TTFT/E2E、请求/响应大小、retry_count 等线上观测字段。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "spec_reasoning_item_replay",
    "group": "Specifications",
    "description": "Responses reasoning item replay (content form)",
    "profiles": ["full", "standard"],
    "run": "test_reasoning_item_replay",
    "priority": "P1",
    "requirement": "协议兼容：Responses input 回放带 content 的 reasoning 条目不被拒",
    "expected": "两组均 200 且含哨兵 → PASS；任一组 4xx 且报 content/array 校验 → FAIL（网关校验过严）；通道未接通 → INCONCLUSIVE；Anthropic 通道 → SKIP。",
    "source": "info.text",
    "name": "思考条目回放（Reasoning Item Replay）",
    "desc": "来源线上实测快照（2026-10-15 经网关 400）：历史 input 含 summary 为空、content=[{type:reasoning_text}] 的 reasoning 条目，重放下一轮时应被接受而非报 array too long。A 组 content 形态 + B 组 summary 形态对照，B 组作合法性锚点。",
    "refs": [{
        "label": "OpenAI Responses API · Reasoning 输入项",
        "url": "https://platform.openai.com/docs/api-reference/responses/create"
    }]
}, {
    "id": "cap_thinking_enabled",
    "group": "Capabilities",
    "description": "Thinking enabled and reasoning content",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_thinking_enabled",
    "priority": "P0",
    "requirement": "思考模式：开启方式和结果表现与原厂一致",
    "expected": "返回非空 reasoning_content → PASS；成功但无 reasoning_content → INCONCLUSIVE。",
    "source": "info.text",
    "name": "深度思考（Thinking）",
    "desc": "开启 thinking（reasoning_effort=high）做一道计算题，验证响应携带 reasoning_content 思维链。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "Thinking 能力文档", "url": "https://docs.bigmodel.cn/cn/guide/capabilities/thinking"}]
}, {
    "id": "cap_thinking_disabled",
    "group": "Capabilities",
    "description": "Turn-level thinking disabled or documented rejection",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_thinking_disabled",
    "priority": "P0",
    "requirement": "思考模式：关闭方式或不可关闭约束与原厂一致",
    "expected": "可关闭模型直接返回哨兵且无 reasoning_content → PASS；不可关闭模型返回 400/422 → PASS；否则 INCONCLUSIVE。",
    "source": "info.text",
    "name": "思考模式 · 关闭（Thinking Mode）",
    "desc": "turn 级关闭 thinking；对 Kimi K2.7 Code 等原厂说明不可关闭的模型，改为验证 disabled 请求被拒绝。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "Thinking Mode 文档", "url": "https://docs.bigmodel.cn/cn/guide/capabilities/thinking-mode"}]
}, {
    "id": "cap_multi_round_chat",
    "group": "Capabilities",
    "description": "Client-supplied multi-round chat",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_multi_round_chat",
    "priority": "P0",
    "requirement": "多轮对话：携带历史消息后上下文保持",
    "expected": "第二轮回复包含 ORCHID-742 → PASS；否则 FAIL。",
    "source": "info.text",
    "name": "多轮对话（Multi-round Chat）",
    "desc": "客户端拼接多轮 messages：第一轮埋入代号 ORCHID-742，第二轮验证模型据历史上下文回忆。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "cap_reasoning_effort",
    "group": "Capabilities",
    "description": "Reasoning effort minimal and max",
    "profiles": ["full", "standard"],
    "run": "test_reasoning_effort",
    "priority": "P1",
    "requirement": "模型特有 thinking 参数：reasoning_effort / effort 枚举",
    "expected": "所有取值请求均 HTTP 200 → PASS；任一失败 → FAIL。",
    "source": "info.text",
    "name": "思考力度（Reasoning Effort）",
    "desc": "遍历文档化的 reasoning_effort 取值（GLM: minimal/max；DeepSeek: high/max），验证均被接受。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "Thinking 能力文档", "url": "https://docs.bigmodel.cn/cn/guide/capabilities/thinking"}]
}, {
    "id": "cap_streaming",
    "group": "Capabilities",
    "description": "SSE streaming",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_streaming",
    "priority": "P0",
    "requirement": "流式输出：chunk 拼接、[DONE]、usage 记录",
    "expected": "HTTP 200 + 见到 [DONE] + 合并内容含 STREAM_OK → PASS；否则 FAIL。",
    "source": "info.text",
    "name": "流式输出（Streaming）",
    "desc": "发起 SSE 流式请求，逐片解析增量并观测流结束标记 [DONE]。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "Streaming 文档", "url": "https://docs.bigmodel.cn/cn/guide/capabilities/streaming"}]
}, {
    "id": "cap_function_calling",
    "group": "Capabilities",
    "description": "Function calling",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_function_calling",
    "priority": "P0",
    "requirement": "工具调用：协议结构和 tool_choice=auto",
    "expected": "返回的 tool_calls 中包含 get_weather 调用 → PASS；否则 FAIL。",
    "source": "info.text",
    "name": "函数调用（Function Calling）",
    "desc": "提供 get_weather 工具，要求模型对「北京」发起函数调用而非凭记忆作答。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "Function Calling 文档", "url": "https://docs.bigmodel.cn/cn/guide/capabilities/function-calling"}]
}, {
    "id": "cap_stream_tool",
    "group": "Capabilities",
    "description": "Streaming function calls",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_stream_tool",
    "priority": "P1",
    "requirement": "工具调用：流式 FC 与 thinking 分离",
    "expected": "合并后的 tool_calls 含 get_weather → PASS；否则 FAIL。",
    "source": "info.text",
    "name": "流式工具调用（Stream Tool）",
    "desc": "流式 + 工具调用，重建流式 tool-call 增量分片（对「上海」）。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "Stream Tool 文档", "url": "https://docs.bigmodel.cn/cn/guide/capabilities/stream-tool"}]
}, {
    "id": "cap_tool_no_false_positive",
    "group": "Capabilities",
    "description": "Tool hallucination guard",
    "profiles": ["full", "standard"],
    "run": "test_tool_no_false_positive",
    "priority": "P1",
    "requirement": "工具鲁棒性：闲聊不误触发工具",
    "expected": "HTTP 200、返回普通内容且 tool_calls 为空 → PASS；否则 FAIL。",
    "source": "info.text",
    "name": "工具调用鲁棒性（No false Positive）",
    "desc": "提供工具但要求普通闲聊，验证模型不会在无匹配需求时误触发工具。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "Function Calling 文档", "url": "https://docs.bigmodel.cn/cn/guide/capabilities/function-calling"}]
}, {
    "id": "cap_tool_result_roundtrip",
    "group": "Capabilities",
    "description": "Tool result follow-up round",
    "profiles": ["full", "standard"],
    "run": "test_tool_result_roundtrip",
    "priority": "P1",
    "requirement": "工具能力深度：工具结果回传、多轮链路闭环",
    "expected": "第二轮答案使用回填结果 → PASS；否则 FAIL。",
    "source": "info.text",
    "name": "工具结果回传（Tool Result）",
    "desc": "第一轮要求工具调用，第二轮回填 tool result，验证工具结果能被模型识别并用于最终回答。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {
        "label": "Function Calling 文档",
        "url": "https://docs.bigmodel.cn/cn/guide/capabilities/function-calling"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "cap_preserved_thinking",
    "group": "Capabilities",
    "description": "Interleaved and preserved thinking",
    "profiles": ["full", "standard"],
    "run": "test_preserved_thinking",
    "priority": "P1",
    "requirement": "Thinking 兼容：保留 reasoning_content 并回传",
    "expected": "第二轮 HTTP 200 且有内容 → PASS；DeepSeek → SKIP。",
    "source": "info.text",
    "name": "保留思考（Thinking Mode · interleaved）",
    "desc": "GLM 专项：开启 clear_thinking=false，在工具结果回填的下一轮验证原始 reasoning_content 被保留（DeepSeek 未文档化此语义，直接 SKIP）。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "Thinking Mode 文档", "url": "https://docs.bigmodel.cn/cn/guide/capabilities/thinking-mode"}]
}, {
    "id": "cap_cache",
    "group": "Capabilities",
    "description": "Implicit context cache",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_cache",
    "priority": "P1",
    "requirement": "Cache 能力：重复上下文 cached_tokens 观测",
    "expected": "第二次 cached_tokens 大于第一次或 >0 → PASS；缓存为零 → INCONCLUSIVE。",
    "source": "info.text",
    "name": "上下文缓存（Cache）",
    "desc": "两次发送完全相同的超长上下文，以第二次的 cached_tokens 判断隐式缓存命中。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "Cache 文档", "url": "https://docs.bigmodel.cn/cn/guide/capabilities/cache"}]
}, {
    "id": "cap_structured_output",
    "group": "Capabilities",
    "description": "JSON object structured output",
    "profiles": ["full", "smoke", "standard"],
    "run": "test_structured_output",
    "priority": "P0",
    "requirement": "结构化输出：json_object 支持",
    "expected": "内容可解析为 JSON 对象且 supported 为布尔值 → PASS；否则 FAIL。",
    "source": "info.text",
    "name": "结构化输出（Struct Output）",
    "desc": "以 response_format=json_object 要求返回结构化 JSON（字段 name/supported/count）。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "结构化输出文档", "url": "https://docs.bigmodel.cn/cn/guide/capabilities/struct-output"}]
}, {
    "id": "cap_json_schema_output",
    "group": "Capabilities",
    "description": "JSON Schema structured output",
    "profiles": ["full", "standard"],
    "run": "test_json_schema_output",
    "priority": "P1",
    "requirement": "结构化输出：json_schema 支持和 schema 遵循",
    "expected": "OpenAI 协议下产出 schema-shaped JSON → PASS；成功但不符 → INCONCLUSIVE；Anthropic → SKIP。",
    "source": "info.text",
    "name": "结构化输出（JSON Schema）",
    "desc": "以 response_format=json_schema 要求返回符合 schema 的 JSON，记录 schema 遵循情况。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "结构化输出文档", "url": "https://docs.bigmodel.cn/cn/guide/capabilities/struct-output"}]
}, {
    "id": "cap_multimodal_image_input",
    "group": "Capabilities",
    "description": "OpenAI-style image input",
    "profiles": ["full", "standard"],
    "run": "test_multimodal_image_input",
    "priority": "P1",
    "requirement": "多模态能力：图片输入按模型说明验证",
    "expected": "支持图片且 OpenAI 协议下 HTTP 200 且有内容 → PASS；不适用模型/协议 → SKIP。",
    "source": "info.text",
    "name": "多模态输入（Image Input）",
    "desc": "对原厂文档声明支持图片输入的模型，发送 OpenAI-style image_url 内容数组做图片输入验收。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "cap_partial_mode",
    "group": "Capabilities",
    "description": "Assistant prefill Partial Mode",
    "profiles": ["full", "standard"],
    "run": "test_partial_mode",
    "priority": "P1",
    "requirement": "Partial Mode：assistant 预填和组合约束",
    "expected": "支持 Partial Mode 的 OpenAI 协议模型接受预填并继续输出 → PASS；不适用模型 → SKIP。",
    "source": "info.text",
    "name": "Partial Mode",
    "desc": "对文档声明支持 Partial Mode 的模型，使用 assistant partial prefill 验证续写模式。",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "cap_tool_choice_modes",
    "group": "Capabilities",
    "description": "Tool choice none and required modes",
    "profiles": ["full", "standard"],
    "run": "test_tool_choice_modes",
    "priority": "P1",
    "requirement": "工具调用：tool_choice none/required 模式与原厂一致",
    "expected": "",
    "source": "info.text",
    "name": "cap_tool_choice_modes",
    "desc": "",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "cap_tool_parallel_calls",
    "group": "Capabilities",
    "description": "Parallel tool calls in one turn",
    "profiles": ["full", "standard"],
    "run": "test_tool_parallel_calls",
    "priority": "P1",
    "requirement": "工具能力深度：并行工具调用",
    "expected": "",
    "source": "info.text",
    "name": "cap_tool_parallel_calls",
    "desc": "",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}, {
    "id": "cap_tool_error_recovery",
    "group": "Capabilities",
    "description": "Tool error result recovery",
    "profiles": ["full", "standard"],
    "run": "test_tool_error_recovery",
    "priority": "P1",
    "requirement": "工具鲁棒性：工具返回错误后模型合理回应",
    "expected": "",
    "source": "info.text",
    "name": "cap_tool_error_recovery",
    "desc": "",
    "refs": [{
        "label": "GLM-5.2 产品说明（智谱原厂）",
        "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2"
    }, {"label": "GLM 对话补全 API 文档", "url": "https://docs.bigmodel.cn/cn/api/introduction"}]
}];
const SAMPLE_RUNS = [{
    "run_id": "20260630_091848_web",
    "metadata": {
        "run_id": "20260630_091848_web",
        "started_at": "2026-06-30T09:18:48.352+00:00",
        "ended_at": "2026-06-30T09:31:11.265+00:00",
        "model": "glm-5.2",
        "api_format": "openai",
        "endpoint": "https://kspmas.ksyun.com/v1/chat/completions",
        "endpoint_path": "",
        "profile": "full",
        "rpm_limit": 500,
        "tpm_limit": 1000000,
        "max_output_tokens": 131072,
        "force_128k_output": false,
        "host": "vm10-0-0-5",
        "authorization_persisted": false
    },
    "counts": {"PASS": 22, "FAIL": 2, "INCONCLUSIVE": 2, "SKIP": 2},
    "running": false,
    "returncode": 1,
    "started_at": "2026-06-30T09:18:48+00:00",
    "mtime": 1782811871.2671459
}, {
    "run_id": "20260626_113236_c4888b06",
    "metadata": {
        "run_id": "20260626_113236_c4888b06",
        "started_at": "2026-06-26T03:32:36.656+00:00",
        "ended_at": "2026-06-26T03:44:46.625+00:00",
        "model": "deepseek-v4-pro",
        "api_format": "anthropic",
        "endpoint": "https://kspmas.ksyun.com/v1/messages",
        "endpoint_path": "",
        "profile": "full",
        "rpm_limit": 1000,
        "tpm_limit": 150000,
        "max_output_tokens": 384000,
        "force_128k_output": false,
        "host": "vm10-0-0-5",
        "authorization_persisted": false
    },
    "counts": {"PASS": 21, "FAIL": 0, "INCONCLUSIVE": 2, "SKIP": 5},
    "running": false,
    "returncode": null,
    "started_at": null,
    "mtime": 1782445486.6265934
}, {
    "run_id": "20260625_231443_web",
    "metadata": {
        "run_id": "20260625_231443_web",
        "started_at": "2026-06-25T23:14:43.783+00:00",
        "ended_at": "2026-06-25T23:23:41.278+00:00",
        "model": "deepseek-v4-pro",
        "api_format": "anthropic",
        "endpoint": "https://kspmas.ksyun.com/v1/messages",
        "endpoint_path": "",
        "profile": "full",
        "rpm_limit": 1000,
        "tpm_limit": 150000,
        "max_output_tokens": 384000,
        "force_128k_output": false,
        "host": "vm10-0-0-5",
        "authorization_persisted": false
    },
    "counts": {"PASS": 16, "FAIL": 1, "INCONCLUSIVE": 2, "SKIP": 5},
    "running": false,
    "returncode": 1,
    "started_at": "2026-06-25T23:14:43+00:00",
    "mtime": 1782429821.2797058
}];
