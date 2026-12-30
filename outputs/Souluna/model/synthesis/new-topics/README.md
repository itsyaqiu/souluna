# 灵犀 · 新增四个主题 / Four new topics

学业、家庭、人际关系和个人成长。All examples are synthetic. No private conversations or birth details were used.

- rag.jsonl 包括 24 条双语记录，每个主题 3 条体系说明和 3 条情境问答。原有知识库中的 7,996 条记录保留。
- examples.html 和 examples.jsonl 包括 16 组双语示范。编号由原文匹配生成。可对照同一情境替换牌面或实际条件的例子。均为合成教学资料，没有经过从业者评审。
- train.jsonl 包含 24 条回答，每条变换一次线索顺序，共 48 条 messages 记录。valid.jsonl 单独保留 8 条中英文验证记录。适合沿用现有 Gemma MLX 工作流。训练目标是原文摘引，编号交由网页端的本机服务处理。
- 当前版加入知识库和训练数据，没有更新模型权重。网页使用已部署的 Gemma 4 E4B v4。示例中的象征意义仅供自我探索。

Rebuild from the project directory with work/ml/bin/python outputs/Souluna/model/synthesis/build-new.py. The source manuscript is new-cases.txt in the parent folder. The source for RAG entries is expand.py. Keep language pairs and reordered copies in the same split. Validation is for development, not an accuracy benchmark.
