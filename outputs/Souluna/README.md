# 问灵犀 · Souluna

双击“打开灵犀.command”启动，打开 http://127.0.0.1:4187/ 。页面底部应显示“本机 AI · Gemma 4”。如果还有旧页面，请在新标签页打开本机地址。所有会话只在本页保留。

直接提问即可。短期选择可能自动抽牌，连续追问通常沿用原牌。可以说“不要抽牌”，或明确指定资料。没有个人资料时模型根据提问给出一般建议。填写出生信息会重新处理最近一条待补资料的问题。本机回答显示 Souluna v4。编号仅标明引号内的原文出处，可在“为什么这么判断？”中核对。模型可能编造、误引或忽略现实情况。仅供文化体验与自我探索。

“本机生成”表示 Gemma 4 E4B 在本地撰写了回答。标为“本地参考”的内容来自离线规则和知识库，包括断网双击 HTML、未加载模型、超时和生成内容未通过检查时的结果。直接打开 index.html 不会启动大模型。服务仅监听 127.0.0.1。网页不调用外部模型接口。

本机工作区已有依赖和模型。压缩包未包含约 5 GB 的 Gemma 基座或 Python 环境。使用 work/ml 的现有 MLX 环境，将 mlx-community/gemma-4-E4B-it-4bit 版本 475b9088d29754a3379866cf5aeb6b41acd313c2 放在项目根目录 work/gemma。训练、测试和结果见 model/synthesis/README.md。旧的 model/README.md 和专题说明对应千问版本。

## English

Launch with 打开灵犀.command and check the Gemma 4 label. The local model writes the answer using supplied evidence and relevant recent questions. The numbered citations point to the supplied clues. They do not certify correctness. “Local guidance” is a rule-based fallback. Refreshing clears the session. For reflection only. The archive excludes the base model and Python environment.

本次训练和验证说明见 model/synthesis/README.md，中英文对照见 model/synthesis/report4.html。
