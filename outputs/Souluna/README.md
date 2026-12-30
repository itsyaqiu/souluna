# 问灵犀 · Souluna

双击“打开灵犀.command”启动，打开 http://127.0.0.1:4187/ 。页面底部应显示“本机 AI · Gemma 4”。如果还有旧页面，请在新标签页打开本机地址。对话只在本页保留。勾选“记住我的生日”后，生日会存在这个浏览器里，可在出生资料表单中删除。

直接提问即可。默认只看八字和星盘，说“算一下”也是看盘。只有点“抽牌”，或在问题里说“抽牌”“用塔罗看”，才会用牌。抽过牌以后的追问沿用原牌，说“算一下”就回到命盘和星盘。八字、星盘和往后五年默认收起，点一下展开。回答里的小编号对应下面的“参考来源”，每条都有可以点开的链接。没有个人资料时模型根据提问给出一般建议。填写出生信息会重新处理最近一条待补资料的问题。点“抽牌”会针对输入框里的问题或上一个问题逐张解读，没有问题时会先问你。默认抽三张，依次是过去、现在、将来，也可以换成“现在、阻碍、建议”等牌阵。填了出生资料后，回答会像聊天一样先说大方向，再列出“你的盘里有什么”和“往后五年的走势”。走势由程序按流年、大运和木星土星行运计算，没有计算喜用神，不保证会发生。

回答标“细批”（英文是 Full reading）时，用的是关闭微调的 Gemma 4（model/synthesis/reading.py），由程序核对牌名、宫位、年份和每年的好坏，并挡住“能量”“象征”这类空话。没通过检查时改用 Souluna v4 的短回答，其中编号标明引号内的原文出处。家暴、自伤类问题不占卜，直接给求助方式。模型可能编造、误引或忽略现实情况。仅供文化体验与自我探索。

“本机生成”表示 Gemma 4 E4B 在本地撰写了回答。标为“本地参考”的内容来自离线规则和知识库，包括断网双击 HTML、未加载模型、超时和生成内容未通过检查时的结果。直接打开 index.html 不会启动大模型。服务仅监听 127.0.0.1。网页不调用外部模型接口。

本机工作区已有依赖和模型。压缩包未包含约 5 GB 的 Gemma 基座或 Python 环境。使用 work/ml 的现有 MLX 环境，将 mlx-community/gemma-4-E4B-it-4bit 版本 475b9088d29754a3379866cf5aeb6b41acd313c2 放在项目根目录 work/gemma。训练、测试和结果见 model/synthesis/README.md。旧的 model/README.md 和专题说明对应千问版本。

## English

Launch with 打开灵犀.command and check the Gemma 4 label. The local model writes the answer using supplied evidence and relevant recent questions. The numbered citations point to the supplied clues. They do not certify correctness. “Local guidance” is a rule-based fallback. Refreshing clears the session. For reflection only. The archive excludes the base model and Python environment.

本次训练和验证说明见 model/synthesis/README.md，中英文对照见 model/synthesis/report4.html。
