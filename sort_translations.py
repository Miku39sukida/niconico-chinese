import re

js_file = r"c:\Users\wangy\Documents\篡改猴脚本\niconico翻译脚本（篡改猴）.js"

with open(js_file, "r", encoding="utf-8") as f:
    content = f.read()

pattern = r"const translations = \[([\s\S]*?)\];"
match = re.search(pattern, content)
if not match:
    print("未找到 translations 数组")
    exit(1)

translations_str = match.group(1)
item_pattern = r'\["([^"]*)",\s*"([^"]*)",\s*(true|false)(?:,\s*(true|false))?(?:,\s*(true|false))?\]'
matches = re.findall(item_pattern, translations_str)

translations = []
for m in matches:
    jp, cn, ignoreWhitespace, partialMatch, matchPre = m
    partialMatch = partialMatch if partialMatch else "false"
    matchPre = matchPre if matchPre else "false"
    translations.append((jp, cn, ignoreWhitespace, partialMatch, matchPre))

def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if len(left[i][0]) >= len(right[j][0]):
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result

sorted_translations = merge_sort(translations)

new_translations_str = "\n".join([f'        ["{jp}", "{cn}", {ignoreWhitespace}, {partialMatch}, {matchPre}],' for jp, cn, ignoreWhitespace, partialMatch, matchPre in sorted_translations])
new_content = content.replace(match.group(1), "\n" + new_translations_str + "\n    ")

with open(js_file, "w", encoding="utf-8") as f:
    f.write(new_content)

print(f"排序完成！共 {len(sorted_translations)} 个词条")
print("已按日文词条长度从长到短排序")