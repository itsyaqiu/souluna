# 灵犀第七轮中英文专业解读

直接打开 report7.html 可以离线阅读。正式网页继续用 v4。本包只有微调增量权重，不含 Gemma 4 E4B 基座、运行环境或个人数据。评估输入都是虚构示例。

训练采用监督微调，从 fourth 继续使用 MLX LoRA，6 层、批量 2、学习率 0.000009，24 步。cases7.txt 每组三行，依次列出双语线索、中文问答和英文问答。前 16 组训练，后 4 组验证。三体系训练样本再变换一次提示和资料顺序。验证损失第 1、6、12、18、24 步分别为 2.775、2.655、2.521、2.438、2.391。保存的 seventh 为第 24 步。

运行原项目的命令如下。重新运行会改写同名结果，建议在副本里运行。评估固定输入，不调用外部模型。bench7 使用网页原有提示，probe7 只在测试进程中替换提示构造函数。报告比较两套提示下各自训练前后的输出。

```sh
D=outputs/Souluna/model/synthesis
py=work/ml/bin/python
$py $D/bench7.py prepare
$py $D/build7.py
sh $D/train7.sh > $D/train7.log 2>&1
$py $D/choose7.py
for version in fourth seventh; do
  $py $D/bench7.py "$version"
  $py $D/probe7.py "$version"
done
$py $D/report7.py
```

notes7.txt 仅点评随包保存的输出，重测后若答案变化需要重新评阅。测试中包含相似主题与训练用牌面，不能据此推算开放场景的准确率。
