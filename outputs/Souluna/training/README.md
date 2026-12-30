# 双语训练包与模型对照测试

本目录为早期数据准备记录。生成模型已在后续版本训练并续训，参见 ../model/专题续训.md。

1. train.jsonl、validation.jsonl 和 test.jsonl 使用 messages 格式。每条包含系统、用户、参考回答。训练 2620 条，验证 340 条，留出 300 条。数据由知识库和模板合成，没有真实用户咨询。中英文对应行同组，反向飞宫、同星体对、同张主题牌等按组切分。按年切分计算案例，训练至 2060，验证至 2080，之后留测。三组无完全相同的用户输入，相关知识和表达模板仍可能共享。lineage.jsonl 可从行号追溯原条目。默认生成数据不含 4123 条组合模板，交节样例只选每年立春。
2. 已实际训练的是本地检索路由器。router_samples.jsonl 包含查询、分类和用于加权的重复种子。src/train.py 从中文一至三字片段和英文词估计分类频率，以平滑后的对数比例计分。router.json 由网页载入，只加权排序，不过滤其他条目。router_checks.jsonl 是 30 道小样本人工编写检查题，27 道分类正确。它不是生成解读准确率。生成式大模型没有训练或上传。
3. blind_questions.jsonl 为中英文问题，answer_key.jsonl 按 id 对应答案和依据。做模型对照时只传 question，隐藏 ID、答案和标签。筛 split=test 用于留出评测，其他行是有意加入的公开校验题。对同一版本模型分别运行无检索、带检索两组，记录模型版本、日期、提示和抽样设置。交节题分别评分年柱、月柱、时区和误差提醒。解读题按引用、方向、是否编造信息和双语一致性人工复核。实际部署 RAG 可以访问知识库，比较结果要标注是否允许工具。未调用 GPT 或 Claude 做跑分，不假设任何模型缺少这些知识。
4. 生成式微调前请复核古籍流派、英文表达、过拟合和提示安全。动态日期应优先使用历法工具。训练样本是设计稿，不是专家签字的标准答案。

English: The local classifier is trained and integrated. The bilingual chat examples are synthetic preparation data for a separate generative fine-tuning step. Keep validation and test out of training. Only pass question text from the blind file to the evaluated model. Compare identical model versions with and without retrieval. No proprietary model has been trained or evaluated here.
