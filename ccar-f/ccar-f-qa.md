# CCAR-F — Claude Certified Architect – Foundations: 309 questions

Source: practice-cert.maithienan.com study mode. Your progress: 0 correct, 0 incorrect, 309 unanswered.

Options are labeled A–E in the order shown on screen. ✅ marks the correct answer(s).

# Nhóm: Chọn 1 đáp án (single choice) — 293 câu


---

## Q1 · single choice · — not answered

A backend MCP tool encounters a timeout while querying a database. Which structured error response design is the correct approach to propagate this to the agent?

- ✅ **A.** Return structured error metadata including an isError: true flag, the error category, and an isRetryable': true boolean.
- **B.** Terminate the MCP server process completely.
- **C.** Return a valid empty JSON array [ ] to avoid crashing the agentic loop.
- **D.** Return a generic {"error": "Operation failed"} to secure internal infrastructure details.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return structured error metadata including an isError: true flag, the error category, and an isRetryable': true boolean.

Timeout là lỗi truy cập có thể tạm thời, không phải dữ liệu rỗng hợp lệ. isError:true kèm loại lỗi và cờ retry của ứng dụng cho agent biết phép tra cứu chưa hoàn thành và có thể phục hồi có giới hạn; tên isRetryable không phải trường MCP bắt buộc.

#### Vì sao các phương án khác không phù hợp?

- **Return a generic {"error": "Operation failed"} to secure internal infrastructure details.**: Thông báo generic không cho model phân biệt timeout với lỗi vĩnh viễn.
- **Return a valid empty JSON array [ ] to avoid crashing the agentic loop.**: Mảng rỗng giả định truy vấn thành công và không có kết quả.
- **Terminate the MCP server process completely.**: Dừng server làm gián đoạn cả công cụ khác thay vì xử lý lỗi cục bộ.

**Tham khảo:**

- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**structured error metadata, MCP, internal infrastructure details, JSON[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q2 · single choice · — not answered

A brokerage's support workflow includes a configured escalation rule: honor a customer's explicit request for a human agent immediately, without attempting to resolve the underlying issue first. A customer messages support: 'I want a real person, not a bot,' regarding a routine request to reset their account password. The agent has not yet attempted any troubleshooting. Per the configured escalation rule, what is the appropriate response?

- **A.** Ask the customer what they need a human agent for, then transfer if the issue is too complex
- **B.** Send the customer the standard reset link first, then transfer to a human agent once it is done
- ✅ **C.** Transfer the chat to a human agent now, leaving the password reset for that agent to handle
- **D.** Offer to reset the password right now, and transfer to a human agent only if the customer asks again

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Transfer the chat to a human agent now, leaving the password reset for that agent to handle

Nội dung được khóa nguồn chọn: Transfer the chat to a human agent now, leaving the password reset for that agent to handle. Explicit request for a human immediately (yêu cầu người thật ngay) là quy tắc đã cấu hình, không phụ thuộc độ khó reset password. Chuyển chat ngay tôn trọng lựa chọn của khách và để human xử lý yêu cầu còn lại, thay vì đặt điều kiện phải thử bot trước.

#### Vì sao các phương án khác không phù hợp?

- **Send the customer the standard reset link first, then transfer to a human agent once it is done**: Send the customer the standard reset link first, then transfer to a human agent once it is done — Gửi reset link để xử lý trước làm chậm escalation và trái điều kiện không thử giải quyết trước.
- **Ask the customer what they need a human agent for, then transfer if the issue is too complex**: Ask the customer what they need a human agent for, then transfer if the issue is too complex — Hỏi vì sao cần người và chỉ chuyển nếu phức tạp thay quy tắc yêu cầu trực tiếp thành kiểm tra độ khó.
- **Offer to reset the password right now, and transfer to a human agent only if the customer asks again**: Offer to reset the password right now, and transfer to a human agent only if the customer asks again — Chờ khách yêu cầu lần hai tạo điều kiện mới không có trong chính sách được nêu.

**Tham khảo:**

- [Customer support agent](https://platform.claude.com/docs/en/about-claude/use-case-guides/customer-support-chat)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**human agent now, Explicit request, human agent[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q3 · single choice · — not answered

A chatbot frequently receives greetings, policy questions, and technical support requests. Which architecture improves maintainability?

- ✅ **A.** Prompt routing based on request type.
- **B.** Disable retrieval.
- **C.** One prompt for every scenario.
- **D.** Maximum temperature.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Prompt routing based on request type.

Nội dung được khóa nguồn chọn: Prompt routing based on request type.. Greetings, policy, technical support là các nhóm yêu cầu có thông tin và quy trình khác nhau. Routing chọn prompt hoặc luồng phù hợp giúp thay đổi từng nhóm độc lập, tránh một prompt lớn chứa nhiều nhánh khó bảo trì.

#### Vì sao các phương án khác không phù hợp?

- **One prompt for every scenario.**: One prompt for every scenario. — Một prompt có thể phù hợp hệ đơn giản, nhưng ở đây trộn các quy trình khác nhau làm khó chỉnh và kiểm thử riêng.
- **Maximum temperature.**: Maximum temperature. — Temperature tối đa không mô đun hóa logic xử lý và có thể tăng biến thiên câu trả lời.
- **Disable retrieval.**: Disable retrieval. — Bỏ retrieval làm mất căn cứ cho câu hỏi chính sách mà không giải quyết cấu trúc workflow.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Prompt routing based, technical support, every scenario, Maximum temperature, Disable retrieval[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q4 · single choice · — not answered

A CI pipeline needs to parse Claude's response programmatically to decide whether a build step should fail. The team wants the reply to always match a specific JSON shape, for example an object with a boolean `passed` field and an array of `issues` strings, regardless of how Claude phrases its reasoning. Which invocation achieves this?

- ✅ **A.** claude -p "review this diff" --output-format json --json-schema '{"type":"object","properties":{"passed":{"type":"boolean"},"issues":{"type":"array","items":{"ty pe":"string"}}},"required":["passed","issues"]}'
- **B.** claude -p "review this diff" --output-format stream-json --verbose --include-partial-messages --max-turns 1
- **C.** claude -p "review this diff and reply with a boolean passed and a list of issues" --output-format json --max-turns 1
- **D.** claude -p "review this diff" --append-system-prompt "Reply only with a JSON object: {passed: boolean, issues: string[]}"

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** claude -p "review this diff" --output-format json --json-schema '{"type":"object","properties":{"passed":{"type":"boolean"},"issues":{"type":"array","items":{"ty pe":"string"}}},"required":["passed","issues"]}'

Nội dung được khóa nguồn chọn: claude -p "review this diff" --output-format json --json-schema '{"type":"object","properties":{"passed":{"type":"boolean"},"issues":{"type":"array","items":{"ty pe":"string"}}},"required":["passed","issues"]}'. Always match JSON shape (luôn theo hình dạng JSON) hướng tới --json-schema, vì --output-format json chỉ đóng gói kết quả CLI và không tự định nghĩa payload passed/issues. Tuy nhiên schema trong nguồn viết sai từ khóa type ở items thành “ty pe”, nên chưa thực sự ràng buộc mọi phần tử issues là chuỗi; khóa phản ánh ý định đúng nhưng câu lệnh cần khôi phục.

#### Vì sao các phương án khác không phù hợp?

- **claude -p "review this diff and reply with a boolean passed and a list of issues" --output-format json --max-turns 1**: claude -p "review this diff and reply with a boolean passed and a list of issues" --output-format json --max-turns 1 — Nhắc trong prompt và max-turns=1 không thực thi schema, còn có thể ngắt workflow trước khi review xong.
- **claude -p "review this diff" --output-format stream-json --verbose --include-partial-messages --max-turns 1**: claude -p "review this diff" --output-format stream-json --verbose --include-partial-messages --max-turns 1 — stream-json và partial events là định dạng truyền sự kiện, không ràng buộc object passed/issues cần đọc.
- **claude -p "review this diff" --append-system-prompt "Reply only with a JSON object: {passed: boolean, issues: string[]}"**: claude -p "review this diff" --append-system-prompt "Reply only with a JSON object: {passed: boolean, issues: string[]}" — System instruction mô tả một hình dạng không thay bước schema validation được CLI hỗ trợ.

**Cần xem lại:** Trong lựa chọn được chọn, items chứa “ty pe” thay vì “type”. Giữ nguyên nguồn và khóa; cần sửa/khôi phục schema trước khi coi lệnh bảo đảm array chuỗi.

**Tham khảo:**

- [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**json, string[]}"[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q5 · single choice · — not answered

A company wants Claude to summarize thousands of support tickets efficiently. Which design scales BEST?

- **A.** Increase temperature.
- ✅ **B.** Process tickets individually and combine summaries.
- **C.** Send all tickets in one request.
- **D.** Remove system prompts.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Process tickets individually and combine summaries.

Nội dung được khóa nguồn chọn: Process tickets individually and combine summaries.. Thousands of tickets (hàng nghìn ticket) nên được chia thành đơn vị hữu hạn, tóm tắt từng ticket rồi tổng hợp các bản tóm tắt. Cách này giữ ranh giới từng vụ việc, hỗ trợ retry riêng và tránh một yêu cầu khổng lồ vượt giới hạn ngữ cảnh; có thể dùng song song hoặc batch nếu thời gian cho phép.

#### Vì sao các phương án khác không phù hợp?

- **Send all tickets in one request.**: Send all tickets in one request. — Một request cho tất cả ticket làm tăng nguy cơ vượt context và bỏ sót chi tiết ở giữa dữ liệu.
- **Increase temperature.**: Increase temperature. — Temperature không phân chia tải hoặc giải quyết giới hạn dung lượng.
- **Remove system prompts.**: Remove system prompts. — Bỏ system prompt không tạo chiến lược mở rộng và có thể mất quy tắc tóm tắt chung.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Process tickets individually, Thousands, Send all tickets, Increase temperature, Remove system prompts[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q6 · single choice · — not answered

A coordinator agent delegates a three-step data migration to a subagent: extract, transform, and load, but the load step fails twice on a database connection reset, a known transient condition, before finally succeeding on the third attempt inside the subagent's own execution. What should the subagent report back to the coordinator?

- **A.** An escalation naming the two connection resets as a credential problem, asking the coordinator to issue new database credentials before the migration is rerun
- **B.** An `isError: true` result listing the two connection resets and the final load success, leaving the coordinator to decide whether to rerun the migration from the start
- **C.** A partial-completion result marking extract and transform as done and load as unconfirmed, leaving the coordinator to verify the target database before continuing
- ✅ **D.** A success result confirming that extract, transform and load finished, keeping the retried load attempts inside the subagent's own run rather than passing them up

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** A success result confirming that extract, transform and load finished, keeping the retried load attempts inside the subagent's own run rather than passing them up

Nội dung được khóa nguồn chọn: A success result confirming that extract, transform and load finished, keeping the retried load attempts inside the subagent's own run rather than passing them up. Finally succeeded (cuối cùng đã thành công) xác định trạng thái kết quả của migration. Báo success của cả ba bước để coordinator không lặp migration; các lần retry có thể lưu ở telemetry, nhưng không trình bày như lỗi chưa giải quyết khi chúng đã được khắc phục.

#### Vì sao các phương án khác không phù hợp?

- **An `isError: true` result listing the two connection resets and the final load success, leaving the coordinator to decide whether to rerun the migration from the start**: An `isError: true` result listing the two connection resets and the final load success, leaving the coordinator to decide whether to rerun the migration from the start — isError=true mô tả sai trạng thái cuối và có thể khiến coordinator chạy lại tác vụ có tác dụng phụ đã hoàn thành.
- **A partial-completion result marking extract and transform as done and load as unconfirmed, leaving the coordinator to verify the target database before continuing**: A partial-completion result marking extract and transform as done and load as unconfirmed, leaving the coordinator to verify the target database before continuing — Load không còn unconfirmed vì đề xác nhận lần ba thành công; báo thiếu làm mất thông tin đã biết.
- **An escalation naming the two connection resets as a credential problem, asking the coordinator to issue new database credentials before the migration is rerun**: An escalation naming the two connection resets as a credential problem, asking the coordinator to issue new database credentials before the migration is rerun — Connection reset được nêu là tạm thời và đã tự phục hồi; không có bằng chứng lỗi credential.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**success result confirming, two connection resets, partial-completion result marking, database credentials before, Connection reset[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q7 · single choice · — not answered

A coordinator dispatches a pricing-lookup subagent against an internal catalog API. The subagent's HTTP call hangs and exceeds its timeout budget before any response arrives. A separate subagent queries the same catalog for a discontinued SKU and receives a 200 response with zero matching rows. How should the two outcomes be reported to the coordinator?

- **A.** Report both as valid empty results, adding a note about the timeout, so neither outcome triggers a retry from the coordinator
- **B.** Report the timeout as a valid empty result, and the zero-row 200 as a retryable access failure that needs a new query
- **C.** Report both as retryable access failures, so the coordinator re-queries the discontinued SKU and the timed-out lookup
- ✅ **D.** Report the timeout as a retryable access failure, and the zero-row 200 as a valid empty result that needs no retry

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Report the timeout as a retryable access failure, and the zero-row 200 as a valid empty result that needs no retry

Nội dung được khóa nguồn chọn: Report the timeout as a retryable access failure, and the zero-row 200 as a valid empty result that needs no retry. Timeout trước phản hồi nghĩa là chưa biết kết quả, khác 200 zero rows là câu trả lời thành công nhưng rỗng. Báo timeout như lỗi truy cập có thể retry và giữ empty result là dữ liệu hợp lệ giúp coordinator phục hồi đúng; lookup là thao tác đọc nên retry không tạo tác dụng phụ giao dịch.

#### Vì sao các phương án khác không phù hợp?

- **Report both as valid empty results, adding a note about the timeout, so neither outcome triggers a retry from the coordinator**: Report both as valid empty results, adding a note about the timeout, so neither outcome triggers a retry from the coordinator — Coi timeout là empty result làm hệ thống tin đã hỏi catalog thành công và không thử lại dữ liệu chưa nhận.
- **Report both as retryable access failures, so the coordinator re-queries the discontinued SKU and the timed-out lookup**: Report both as retryable access failures, so the coordinator re-queries the discontinued SKU and the timed-out lookup — Zero rows đã là câu trả lời hợp lệ; retry cùng query thường chỉ lặp lại dữ liệu rỗng.
- **Report the timeout as a valid empty result, and the zero-row 200 as a retryable access failure that needs a new query**: Report the timeout as a valid empty result, and the zero-row 200 as a retryable access failure that needs a new query — Đảo phân loại vừa bỏ retry cho kết nối chưa trả lời vừa retry câu trả lời rỗng hợp lệ.

**Tham khảo:**

- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**retryable access failure, neither outcome triggers, SKU[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q8 · single choice · — not answered

A coordinator dispatches the same document-indexing task to three subagents in parallel, each covering a different folder. Subagent 1 finishes cleanly. Subagent 2 hits a permission error on one file it cannot resolve locally and reports partial results plus that failure. Subagent 3's process crashes with no output at all. How should the coordinator's downstream handling differ between subagent 2 and subagent 3?

- **A.** For subagent 2, merge the partial results into the index and mark the folder done, logging the permission error as a non-blocking warning; for subagent 3, mark the folder done as well, treating the absence of reported file errors as a clean run.
- ✅ **B.** For subagent 2, keep its partial results in the index and follow up on the one file it reported as blocked by a permission error; for subagent 3, queue the whole folder for a fresh indexing run and treat none of its files as confirmed indexed.
- **C.** For subagent 2, discard its partial results and error report, then queue the whole folder for a fresh indexing run from the start; for subagent 3, queue the whole folder for a fresh indexing run and treat none of its files as confirmed indexed.
- **D.** For subagent 2, keep its partial results and retry only the file that hit the permission error; for subagent 3, retry the files most likely to have hit the same permission error, using the earlier failure as the working diagnosis for the crash.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** For subagent 2, keep its partial results in the index and follow up on the one file it reported as blocked by a permission error; for subagent 3, queue the whole folder for a fresh indexing run and treat none of its files as confirmed indexed.

Nội dung được khóa nguồn chọn: For subagent 2, keep its partial results in the index and follow up on the one file it reported as blocked by a permission error; for subagent 3, queue the whole folder for a fresh indexing run and treat none of its files as confirmed indexed.. Partial output có bằng chứng khác no output (không có đầu ra). Với worker báo một file lỗi, giữ phần đã xác nhận và xử lý quyền cho file đó; worker crash không có output thì chưa có file nào được xác nhận, cần chạy lại phạm vi đó hoặc khôi phục checkpoint nếu có.

#### Vì sao các phương án khác không phù hợp?

- **For subagent 2, discard its partial results and error report, then queue the whole folder for a fresh indexing run from the start; for subagent 3, queue the whole folder for a fresh indexing run and treat none of its files as confirmed indexed.**: For subagent 2, discard its partial results and error report, then queue the whole folder for a fresh indexing run from the start; for subagent 3, queue the whole folder for a fresh indexing run and treat none of its files as confirmed indexed. — Bỏ kết quả phần đã hoàn tất lãng phí và mất thông tin lỗi cụ thể có thể dùng để phục hồi có mục tiêu.
- **For subagent 2, keep its partial results and retry only the file that hit the permission error; for subagent 3, retry the files most likely to have hit the same permission error, using the earlier failure as the working diagnosis for the crash.**: For subagent 2, keep its partial results and retry only the file that hit the permission error; for subagent 3, retry the files most likely to have hit the same permission error, using the earlier failure as the working diagnosis for the crash. — Không có bằng chứng crash cùng nguyên nhân permission; retry vài file đoán trước có thể bỏ cả folder chưa xử lý.
- **For subagent 2, merge the partial results into the index and mark the folder done, logging the permission error as a non-blocking warning; for subagent 3, mark the folder done as well, treating the absence of reported file errors as a clean run.**: For subagent 2, merge the partial results into the index and mark the folder done, logging the permission error as a non-blocking warning; for subagent 3, mark the folder done as well, treating the absence of reported file errors as a clean run. — Có lỗi chưa xử lý và không có output không thể được coi là hoàn tất sạch.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**keep its partial results, permission error, discard its partial[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q9 · single choice · — not answered

A coordinator prompt for a "research-assistant" subagent currently reads: "Step 1: search for the top 5 articles. Step 2: open each one. Step 3: extract the publish date. Step 4: return a table." Reviewers find the subagent produces a table even when the most useful sources have no clear publish date, or when six sources would answer the question better than five. What change to the coordinator prompt would improve outcomes here?

- **A.** Keep the numbered list but add a fifth step that re-reads each article's byline and metadata to confirm the extracted publish date before the table is returned
- **B.** Keep the numbered list but add a branch to step 3: skip articles without a clear date and open the next search result until five dated articles are collected
- ✅ **C.** Replace the numbered list with a brief stating the research goal and the quality bar for sources, and let the subagent decide how many to read and what to report
- **D.** Expand the four steps into ten, spelling out search query wording, click order and date field extraction so each decision point is fixed in advance

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Replace the numbered list with a brief stating the research goal and the quality bar for sources, and let the subagent decide how many to read and what to report

Nội dung được khóa nguồn chọn: Replace the numbered list with a brief stating the research goal and the quality bar for sources, and let the subagent decide how many to read and what to report. Chọn đúng năm bài có ngày là thủ tục đang lấn át mục tiêu nghiên cứu. Nêu research goal và quality bar cho phép worker chọn số nguồn và đầu ra phù hợp bằng chứng, đồng thời giữ tiêu chí chất lượng để coordinator đánh giá.

#### Vì sao các phương án khác không phù hợp?

- **Keep the numbered list but add a branch to step 3: skip articles without a clear date and open the next search result until five dated articles are collected**: Keep the numbered list but add a branch to step 3: skip articles without a clear date and open the next search result until five dated articles are collected — Bắt đủ năm bài có ngày vẫn có thể bỏ nguồn tốt nhất chỉ vì thiếu ngày rõ.
- **Keep the numbered list but add a fifth step that re-reads each article's byline and metadata to confirm the extracted publish date before the table is returned**: Keep the numbered list but add a fifth step that re-reads each article's byline and metadata to confirm the extracted publish date before the table is returned — Kiểm tra ngày kỹ hơn không sửa việc ép bảng và số nguồn khi chúng không phù hợp câu hỏi.
- **Expand the four steps into ten, spelling out search query wording, click order and date field extraction so each decision point is fixed in advance**: Expand the four steps into ten, spelling out search query wording, click order and date field extraction so each decision point is fixed in advance — Mười bước cố định làm giảm quyền thích ứng hơn nữa, chính là nguyên nhân đang quan sát.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**subagent decide, search result until, publish date, date field extraction[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q10 · single choice · — not answered

A coordinator runs a "web-researcher" subagent that gathers ten sources on a topic, then spawns a "synthesis" subagent to write the final report. The synthesis subagent's output ignores nearly all of the researcher's findings and instead re-derives generic conclusions from scratch. The coordinator's prompt to synthesis only said "Write a report based on the research that was just completed." What change fixes this?

- ✅ **A.** Paste the web-researcher's full notes and source details into the synthesis subagent's prompt text, so it can write the report from that material
- **B.** Give the synthesis subagent the same search tools as web-researcher, so it can run its own searches on the topic before writing the report
- **C.** Raise the synthesis subagent's maxTurns limit, so it has more turns to work through the topic and build the report from what it finds
- **D.** Switch the synthesis subagent to a larger model, so it can work out from the short prompt which research the coordinator is referring to

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Paste the web-researcher's full notes and source details into the synthesis subagent's prompt text, so it can write the report from that material

Nội dung được khóa nguồn chọn: Paste the web-researcher's full notes and source details into the synthesis subagent's prompt text, so it can write the report from that material. Based on research just completed (dựa vào nghiên cứu vừa xong) là tham chiếu không có dữ liệu. Đưa notes và nguồn vào prompt synthesis sửa trực tiếp đầu vào thiếu, cho phép report sử dụng mười nguồn đã tìm thay vì suy ra nghiên cứu từ một câu ngắn.

#### Vì sao các phương án khác không phù hợp?

- **Raise the synthesis subagent's maxTurns limit, so it has more turns to work through the topic and build the report from what it finds**: Raise the synthesis subagent's maxTurns limit, so it has more turns to work through the topic and build the report from what it finds — Thêm lượt không làm agent biết notes chưa từng được chuyển cho nó.
- **Switch the synthesis subagent to a larger model, so it can work out from the short prompt which research the coordinator is referring to**: Switch the synthesis subagent to a larger model, so it can work out from the short prompt which research the coordinator is referring to — Model lớn hơn không thể biết nội dung riêng của lần nghiên cứu chỉ từ tham chiếu mơ hồ.
- **Give the synthesis subagent the same search tools as web-researcher, so it can run its own searches on the topic before writing the report**: Give the synthesis subagent the same search tools as web-researcher, so it can run its own searches on the topic before writing the report — Tìm lại có thể tốn công và cho nguồn khác; cần chuyển nghiên cứu đã có, không bắt đầu lại để che lỗi handoff.

**Tham khảo:**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**source details into, synthesis subagent[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q11 · single choice · — not answered

A critical bug is affecting production users. Error logs show exceptions in the OrderProcessing module with a clear stack trace pointing to a specific function. You haven't worked with this module before. What's the most effective approach?

- **A.** Use plan mode to analyze the error in context of the module's design, enumerate potential root causes, and prioritize fixes systematically.
- **B.** Start with direct execution to gather initial information, then switch to plan mode to design a comprehensive solution before implementing any changes.
- **C.** Enter plan mode to explore the module's architecture and dependencies before attempting any fixes.
- ✅ **D.** Use direct execution to examine the stack trace, read the relevant code, and implement a fix once you identify the root cause.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use direct execution to examine the stack trace, read the relevant code, and implement a fix once you identify the root cause.

Điều tra trực tiếp stack trace và hàm liên quan, chỉ sửa sau khi xác định nguyên nhân. Thực thi trực tiếp vẫn có chẩn đoán và kiểm chứng; tránh trì hoãn sự cố cục bộ bằng lập kế hoạch kiến trúc rộng.

#### Vì sao các phương án khác không phù hợp?

- **Start with direct execution to gather initial information, then switch to plan mode to design a comprehensive solution before implementing any changes.**: Bắt chuyển sang kế hoạch tổng thể sau xem ban đầu không cần nếu nguyên nhân cục bộ đã rõ.
- **Use plan mode to analyze the error in context of the module's design, enumerate potential root causes, and prioritize fixes systematically.**: Liệt kê giả thuyết rộng trong plan mode có thể chậm khi trace cụ thể đã chỉ điểm vào.
- **Enter plan mode to explore the module's architecture and dependencies before attempting any fixes.**: Khảo sát toàn kiến trúc module trước điều tra mục tiêu mở rộng phạm vi quá bằng chứng lỗi đang có.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Common workflows](https://code.claude.com/docs/en/common-workflows)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**direct execution, stack trace, prioritize fixes systematically, dependencies before attempting[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q12 · single choice · — not answered

A customer raises three separate issues during one session: a refund inquiry (turns 1-15), a subscription question (turns 16-30), and a payment method update (turns 31-45). At turn 48, the customer asks "What happened with my refund?" The conversation is approaching context limits. What strategy best maintains the agent's ability to address all issues throughout the session?

- **A.** Summarize earlier turns into a narrative description, preserving full message history only for the active issue.
- **B.** Implement sliding window context that retains the most recent 30 turns.
- ✅ **C.** Extract and persist structured issue data (order IDs, amounts, statuses) into a separate context layer.
- **D.** Rely on MCP tools to re-fetch relevant information on demand when the customer references earller issues.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Extract and persist structured issue data (order IDs, amounts, statuses) into a separate context layer.

Lưu hồ sơ cấu trúc gọn cho từng vấn đề gồm mã, số tiền, trạng thái ngoài cửa sổ lượt và đưa hồ sơ liên quan vào khi cần. Hoàn tiền không mất sau trao đổi gói dịch vụ và phương thức trả.

#### Vì sao các phương án khác không phù hợp?

- **Implement sliding window context that retains the most recent 30 turns.**: Ba mươi lượt cuối loại nhiều phần điều tra hoàn tiền khách đang hỏi lại.
- **Rely on MCP tools to re-fetch relevant information on demand when the customer references earller issues.**: Tra backend lại có thể lấy dữ kiện đơn nhưng không lấy quyết định, cam kết hoặc trạng thái trao đổi chưa giải quyết.
- **Summarize earlier turns into a narrative description, preserving full message history only for the active issue.**: Tóm tắt văn xuôi có thể bỏ mã và trạng thái chính xác mà hồ sơ cấu trúc giữ rõ.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**IDs, Implement sliding window, MCP, customer, Summarize earlier turns[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q13 · single choice · — not answered

A customer returns 4 hours after their initial session about the same billing dispute. The previous 32-turn session contains context: lookup_status_result messages containing "Status: Pending Refund" and significant tokens from prior lookup results. The agent needs to be prepared to answer the customer fully. What approach most reliably handles returning customers?

- **A.** Resume with the full conversation and add a system prompt instruction that instructs the agent to prioritize resolving the pending refund.
- ✅ **B.** Start a new session, inject a structured summary of the previous interaction (issue type, resolution steps, current status), then make fresh tool calls as needed.
- **C.** Resume with state and configure the agent to automatically re-call all previous tool_results messages to ensure data freshness.
- **D.** Create a new session with a structured summary of the previous interaction (issue type, resolution steps, current status), then make fresh tool calls as needed.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Start a new session, inject a structured summary of the previous interaction (issue type, resolution steps, current status), then make fresh tool calls as needed.

Khách quay lại sau bốn giờ, còn trạng thái “Pending Refund” là ảnh chụp tại thời điểm phiên trước. Việc lưu hoặc tiếp tục phiên không tự đồng bộ trạng thái hoàn tiền với hệ thống nghiệp vụ. Với tình huống này, một phiên mới nhận bản tóm tắt có cấu trúc về tranh chấp và các bước đã làm sẽ giữ được ngữ cảnh cần thiết mà không nạp lại toàn bộ 32 lượt. Khi cần trả lời trạng thái hiện tại, agent phải tra cứu lại dữ liệu liên quan rồi mới kết luận; trạng thái trong tóm tắt chỉ là trạng thái đã ghi nhận trước đó. Tuy nhiên, lựa chọn “Create a new session…” và “Start a new session…” đều mô tả cùng quy trình này, nên nội dung đề hiện không đủ để chọn duy nhất một trong hai.

#### Vì sao các phương án khác không phù hợp?

- **Resume with state and configure the agent to automatically re-call all previous tool_results messages to ensure data freshness.**: Một tool_result là dữ liệu kết quả đã lưu, không phải lệnh có thể tự chạy lại. Gọi lại tất cả công cụ trước đây vừa tốn lượt xử lý vừa có thể lặp hành động làm thay đổi dữ liệu, nếu lịch sử có loại công cụ đó. Chỉ cần làm mới những tra cứu liên quan đến câu hỏi hiện tại, thay vì phát lại toàn bộ lịch sử.
- **Create a new session with a structured summary of the previous interaction (issue type, resolution steps, current status), then make fresh tool calls as needed.**: Lựa chọn này cũng tạo phiên mới, chuyển bản tóm tắt có cấu trúc và tra cứu dữ liệu mới khi cần. Đây là phương án tương đương về mặt kỹ thuật với lựa chọn được khóa nguồn chọn; không có căn cứ trong đề để giải thích rằng nó sai. Cần biên tập lại một trong hai lựa chọn hoặc làm rõ tiêu chí phân biệt.
- **Resume with the full conversation and add a system prompt instruction that instructs the agent to prioritize resolving the pending refund.**: Nhắc ưu tiên giải quyết hoàn tiền chỉ thay đổi chỉ dẫn về mục tiêu. Nó không xác nhận trạng thái mới trong hệ thống nghiệp vụ, không loại bỏ kết quả tra cứu đã cũ và vẫn mang theo toàn bộ lịch sử dài. Tiếp tục phiên có thể phù hợp nếu chủ động quản lý dữ liệu cũ và làm mới trạng thái, nhưng lựa chọn này chưa nêu các bước đó.

**Cần xem lại:** Giữ nguyên khóa nguồn, câu hỏi và mọi lựa chọn. Hai lựa chọn “Create a new session…” và “Start a new session…” tương đương về nội dung; đề chọn một đáp án hiện không có lời giải duy nhất. Không bác lựa chọn tương đương để hợp thức hóa khóa nguồn.

**Tham khảo:**

- [Work with sessions — Claude Agent SDK](%5C%22https%3A//code.claude.com/docs/en/agent-sdk/sessions%5C%22)
- [Context editing — Claude Platform](%5C%22https%3A//platform.claude.com/docs/en/build-with-claude/context-editing%5C%22)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**previous interaction, Pending Refund, previous tool_results messages[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q14 · single choice · — not answered

A customer returns 4 hours after their initiar session about the same billing dispute. The previous 32-turn session contains lookup_order results showing "Status: PENDING, Expected resolution: 24-48 hours." In testing, you observe that when resuming sessions with stale tool results, the agent often references the outdated data in responses (e.g., "I see your refund is still being processed") even after subsequent fresh tool calls return different information. What approach most reliably handles returning customers?

- **A.** Resume with full history and configure the agent to automatically re-call all previously used tools at session start to ensure data freshness.
- ✅ **B.** Start a new session, inject a structured summary of the previous interaction (issue type, actions taken, resolution status), then make fresh tool calls before engaging.
- **C.** Resume with full history but filter out previous tool_result messages before resuming, keeping only the human/assistant turns so the agent must re-fetch needed data.
- **D.** Resume with full history and add a system prompt instruction telling the agent to always prefer the most recent tool results when multiple calls to thesame tool exist in context.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Start a new session, inject a structured summary of the previous interaction (issue type, actions taken, resolution status), then make fresh tool calls before engaging.

Sau bốn giờ, trạng thái refund biến động nên transcript đầy đủ chứa dữ liệu có nguy cơ neo sai. Session mới với tóm tắt có cấu trúc giữ mục đích và hành động cũ, còn lookup mới cung cấp trạng thái hiện tại trước khi trả lời.

#### Vì sao các phương án khác không phù hợp?

- **Resume with full history but filter out previous tool_result messages before resuming, keeping only the human/assistant turns so the agent must re-fetch needed data.**: Xóa riêng tool_result có thể phá cặp tool_use/tool_result và vẫn giữ lời assistant nhắc dữ liệu cũ.
- **Resume with full history and add a system prompt instruction telling the agent to always prefer the most recent tool results when multiple calls to thesame tool exist in context.**: Chỉ dẫn ưu tiên dữ liệu mới không loại bỏ ảnh hưởng của lịch sử dài bị cũ.
- **Resume with full history and configure the agent to automatically re-call all previously used tools at session start to ensure data freshness.**: Gọi lại mọi tool tốn công, có thể lặp tác dụng phụ và vẫn giữ lịch sử nhiễu.

**Tham khảo:**

- [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions)
- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**previous interaction, fresh tool calls, previous tool_result messages, prompt instruction telling, automatically re-call all[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q15 · single choice · — not answered

A customer sends: "This is frustrating. I've explained my issue twice and nothing is being resolved. I want to talk to a real person NOW." The agent has not yet called any tools to investigate their account. What should the agent do?

- **A.** Briefly explain what the agent can help with and offer to resolve the issue quickly, escalating only if the customer repeats their request.
- **B.** Acknowledge the frustration and ask one targeted question to understand the specific issue before escalating.
- ✅ **C.** Immediately call escalate_to_human with the conversation history.
- **D.** First call get_customer and lookup_order to gather account context, then escalate to a human agent.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Immediately call escalate_to_human with the conversation history.

“A real person NOW” là yêu cầu người thật rõ ràng, không chỉ sentiment tiêu cực. Chuyển ngay kèm lịch sử sẵn có tôn trọng yêu cầu; điều tra account trước chỉ làm trì hoãn một quyết định mà người dùng đã nêu.

#### Vì sao các phương án khác không phù hợp?

- **Briefly explain what the agent can help with and offer to resolve the issue quickly, escalating only if the customer repeats their request.**: Buộc khách lặp lại yêu cầu làm họ phải vượt thêm rào cản mới được chuyển.
- **First call get_customer and lookup_order to gather account context, then escalate to a human agent.**: Thu thập account trước trái tính ngay lập tức của yêu cầu chuyển.
- **Acknowledge the frustration and ask one targeted question to understand the specific issue before escalating.**: Một câu hỏi chẩn đoán nữa không cần để quyết định có tôn trọng yêu cầu người thật.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Immediately call escalate_to_human, NOW, customer repeats their, First call get_customer, issue before escalating[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q16 · single choice · — not answered

A customer submits a single request containing three distinct, complex issues (e.g., a missing item, a billing dispute, and a technical bug). How should the agentic workflow handle this multi-concern request?

- **A.** Process the first issue identified and ignore the others to maintain workflow focus.
- **B.** Politely request the user to submit three separate support tickets.
- **C.** Escalate the conversation to a human immediately to avoid exceeding capability limits.
- ✅ **D.** Decompose the request into distinct items, investigate each in parallel using shared context, and synthesize a unified resolution.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Decompose the request into distinct items, investigate each in parallel using shared context, and synthesize a unified resolution.

Nội dung được khóa nguồn chọn: Decompose the request into distinct items, investigate each in parallel using shared context, and synthesize a unified resolution.. Three distinct issues (ba vấn đề riêng) cần được theo dõi tách biệt rồi gộp thành câu trả lời thống nhất. Các điều tra độc lập có thể chạy song song; shared context phải là dữ liệu được chuyển rõ và có kiểm soát, không phải giả định mọi agent tự dùng chung bộ nhớ.

#### Vì sao các phương án khác không phù hợp?

- **Politely request the user to submit three separate support tickets.**: Politely request the user to submit three separate support tickets. — Bắt khách tạo ba ticket đẩy việc phân loại sang khách dù hệ thống có thể tách và theo dõi từng mục.
- **Escalate the conversation to a human immediately to avoid exceeding capability limits.**: Escalate the conversation to a human immediately to avoid exceeding capability limits. — Có nhiều vấn đề chưa chứng minh thiếu quyền, thiếu công cụ hay khoảng trống chính sách cần con người.
- **Process the first issue identified and ignore the others to maintain workflow focus.**: Process the first issue identified and ignore the others to maintain workflow focus. — Bỏ qua hai vấn đề khiến yêu cầu chưa được giải quyết đầy đủ.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**request into distinct, Three distinct, separate support tickets, exceeding capability limits, maintain workflow focus[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q17 · single choice · — not answered

A customer writes: "I've been going back and forth on this return for days. I just want to speak to someone who can actually help me." The agent has confirmed via lookup_order that the return is straightforward - within policy and eligible for immediate processing. What should the agent do?

- **A.** Process the refund via process_refund to resolve the underlying issue, then inform them it's complete
- **B.** Call escalate_to_human immediately to honor the customer's request
- ✅ **C.** Acknowledge frustration, inform them this is resolvable now, and offer to complete it or escalate
- **D.** Ask what specifically hasn't worked in previous attempts before deciding whether to escalate or resolve automatically

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Acknowledge frustration, inform them this is resolvable now, and offer to complete it or escalate

Khóa nguồn diễn giải lời than phiền là mong được giúp hiệu quả chứ chưa nhất thiết đòi một nhân viên con người, nên đề nghị giải quyết ngay hoặc chuyển là cách trả quyền chọn. Nếu người dùng đã yêu cầu người thật rõ ràng, cần chuyển thay vì tiếp tục thuyết phục tự động xử lý.

#### Vì sao các phương án khác không phù hợp?

- **Process the refund via process_refund to resolve the underlying issue, then inform them it's complete**: Tự hoàn tiền bỏ qua mong muốn người dùng vừa bày tỏ về cách được hỗ trợ.
- **Call escalate_to_human immediately to honor the customer's request**: Chuyển ngay là phù hợp nếu đây là yêu cầu người thật; wording hiện tại khiến hai cách diễn giải cạnh tranh.
- **Ask what specifically hasn't worked in previous attempts before deciding whether to escalate or resolve automatically**: Hỏi lại lịch sử thêm trì hoãn khi đã biết return đơn giản và đủ điều kiện.

**Cần xem lại:** Câu “speak to someone” có thể được hiểu là yêu cầu người thật; khóa đề nghị lựa chọn thay vì chuyển ngay nên mơ hồ.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Acknowledge frustration, refund via process_refund, customer, previous attempts before[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q18 · single choice · — not answered

A developer asks the agent to 'read the project configuration file to determine the database connection string'. Which built-in tool represents the correct architectural choice for this task?

- **A.** Grep( Glob ( " config. j son " )
- **B.** "database", "config. j son
- **C.** Bash("cat config. j son")
- ✅ **D.** Read (" config. j son

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Read (" config. j son

Nhiệm vụ là đọc nội dung file config đã biết, nên công cụ Read là giao diện trực tiếp. Tuy nhiên các lựa chọn bị mất cú pháp và dấu đóng, nên chỉ xác định được ý định chọn Read chứ không thể coi đoạn gọi trong nguồn là ví dụ có thể chạy.

#### Vì sao các phương án khác không phù hợp?

- **"database", "config. j son**: Mảnh “database, config…” không xác định công cụ hoặc thao tác hợp lệ để đọc nội dung.
- **Bash("cat config. j son")**: Shell cat có thể đọc file nhưng kém trực tiếp khi đã có Read chuyên dụng.
- **Grep( Glob ( " config. j son " )**: Glob tìm đường dẫn và Grep tìm nội dung khớp mẫu, không thay bước đọc cấu hình đã biết.

**Cần xem lại:** Nhiều lựa chọn là code bị cắt, bao gồm lựa chọn khóa nguồn; cần khôi phục cú pháp từ nguồn đáng tin.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**config, "database", "config. j son, database[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q19 · single choice · — not answered

A developer at quicktechie.com is assigned a task to migrate a core utility library that is imported by over 45 different files across the repository. Which execution approach should the developer take?

- **A.** Use a custom slash command designed to bypass context limits.
- **B.** Start with Direct Execution, and manually switch to Plan Mode only if unexpected compilation errors occur.
- **C.** Use Direct Execution to make incremental changes and let the implementation naturally reveal dependency boundaries.
- ✅ **D.** Use Plan Mode to explore the codebase, understand dependencies, and design an architectural approach before committing to file modifications.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use Plan Mode to explore the codebase, understand dependencies, and design an architectural approach before committing to file modifications.

Utility dùng ở hơn 45 file có phụ thuộc rộng; sửa trước rồi mới hiểu ranh giới dễ bỏ caller hoặc phá hợp đồng. Plan Mode cho phép khảo sát chỗ dùng, xác định tương thích và trình cách chuyển đổi trước khi chỉnh file.

#### Vì sao các phương án khác không phù hợp?

- **Use Direct Execution to make incremental changes and let the implementation naturally reveal dependency boundaries.**: Để implementation tự lộ phụ thuộc phát hiện rủi ro sau khi đã sửa rộng.
- **Use a custom slash command designed to bypass context limits.**: Slash command không mặc nhiên vượt được giới hạn context hoặc thay phân tích phụ thuộc.
- **Start with Direct Execution, and manually switch to Plan Mode only if unexpected compilation errors occur.**: Đợi lỗi compile rồi lập kế hoạch là phản ứng muộn với rủi ro đã biết.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Use Plan Mode, Plan Mode, Use Direct Execution, slash command designed, Direct Execution[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q20 · single choice · — not answered

A developer at quicktechie.com wants to configure Claude Code to always use their preferred Vim keybindings, without enforcing this standard on the rest of their team. Where must this configuration be placed?

- **A.** In .claude/CLAUDE.md at the project root.
- ✅ **B.** In ~/.claude/CLAUDE.md in the user's home directory.
- **C.** In src/CLAUDE.md within the relevant module directory.
- **D.** In a .mcp.json configuration file within the workspace.

**Answer:** B

<details><summary>Explanation</summary>

#### Tóm tắt đáp án đúng

- **In ~/.claude/CLAUDE.md in the user's home directory.** — Trong các phương án đã cho, tệp này phù hợp nhất về phạm vi. Claude đọc chỉ dẫn trong tệp này khi người dùng làm việc ở các dự án khác nhau, và đồng đội có thể giữ thiết lập riêng. Để bật Vim keybindings trong ô nhập prompt, hãy đặt `"editorMode": "vim"` trong `~/.claude/settings.json`.

#### Giải thích các phương án sai

- **In .claude/CLAUDE.md at the project root.** — Tệp này cung cấp chỉ dẫn cho một dự án. Đồng đội cũng nhận được các chỉ dẫn đó nếu tệp được đưa vào version control, nên vị trí này không phù hợp với tùy chọn cá nhân dùng trên mọi dự án.
- **In a .mcp.json configuration file within the workspace.** — Tệp này khai báo các MCP servers để Claude Code kết nối với công cụ hoặc dịch vụ bên ngoài. Thiết lập `editorMode` thuộc về `settings.json`.
- **In src/CLAUDE.md within the relevant module directory.** — Claude đọc tệp này khi làm việc với nội dung trong `src/`. Phạm vi đó phù hợp với chỉ dẫn cho module, còn Vim keybindings cần áp dụng trong ô nhập prompt ở mọi dự án của người dùng.

#### Từ khóa

- **without enforcing this standard on the rest of their team** — Tùy chọn chỉ áp dụng cho người dùng đã đặt nó. Đồng đội có thể giữ thiết lập riêng.
- **~/.claude/CLAUDE.md** — Tệp chứa chỉ dẫn cá nhân mà Claude đọc khi làm việc ở các dự án khác nhau.
- **.claude/CLAUDE.md at the project root** — Tệp chứa chỉ dẫn cho một dự án và có thể được chia sẻ qua version control.
- **.mcp.json** — Tệp khai báo các MCP servers mà Claude Code có thể kết nối trong dự án.
- **src/CLAUDE.md** — Tệp chứa chỉ dẫn mà Claude đọc khi làm việc với nội dung trong `src/`.
- **editorMode** — Thiết lập điều khiển cách các phím hoạt động trong ô nhập prompt. Giá trị `"vim"` bật Vim keybindings.

#### Khuyến nghị

Khi cần bật Vim keybindings cho riêng mình, mở `/config` và chọn **Editor mode** để Claude Code lưu thiết lập cá nhân. Nếu muốn dùng `jj` thay cho Escape khi đang ở INSERT mode, thêm `vimInsertModeRemaps` vào `~/.claude/settings.json`.

#### Tài liệu tham khảo

- [How Claude remembers your project](https://code.claude.com/docs/en/memory#choose-where-to-put-claudemd-files)
- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp#project-scope)
- [Vim editor mode](https://code.claude.com/docs/en/interactive-mode#vim-editor-mode)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q21 · single choice · — not answered

A developer configured `allowed-tools: Write Edit` on a skill, expecting this to prevent Claude from ever calling Bash while the skill runs. During a session, Claude still calls Bash after asking for the user's approval. Why did this happen, and what should the developer configure instead to fully remove Bash from the available pool while the skill is active?

- **A.** `allowed-tools` only governs tools the user invokes directly, not tools Claude picks on its own during the run. Set `model: inherit` so the skill uses the session's model, which limits Claude's own tool choices to the listed tools.
- **B.** `allowed-tools` needs wildcard patterns such as `Write*` and `Edit*` to work as a restriction, so bare tool names are not treated as a limit. Rewrite the entries on the skill with a trailing `*` so only those two tools can be called.
- ✅ **C.** `allowed-tools` only grants the listed tools permission to run without a prompt and leaves the other tools callable. Add `disallowed-tools: Bash` to the skill so that Bash is taken out of the tools Claude can call during the run.
- **D.** `allowed-tools` is applied only after the skill finishes running, so it has no effect on Bash calls made during the run. Set `context: fork` so the skill runs in an isolated subagent that receives only the tools listed in the skill.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** `allowed-tools` only grants the listed tools permission to run without a prompt and leaves the other tools callable. Add `disallowed-tools: Bash` to the skill so that Bash is taken out of the tools Claude can call during the run.

Nội dung được khóa nguồn chọn: `allowed-tools` only grants the listed tools permission to run without a prompt and leaves the other tools callable. Add `disallowed-tools: Bash` to the skill so that Bash is taken out of the tools Claude can call during the run.. Without a prompt và removed from available pool (không hỏi quyền, loại khỏi tập công cụ) là hai mức khác nhau. allowed-tools cấp quyền trước cho Write/Edit nhưng không cấm Bash; disallowed-tools: Bash loại Bash trong lúc skill có hiệu lực theo tài liệu Claude Code hiện hành.

#### Vì sao các phương án khác không phù hợp?

- **`allowed-tools` is applied only after the skill finishes running, so it has no effect on Bash calls made during the run. Set `context: fork` so the skill runs in an isolated subagent that receives only the tools listed in the skill.**: `allowed-tools` is applied only after the skill finishes running, so it has no effect on Bash calls made during the run. Set `context: fork` so the skill runs in an isolated subagent that receives only the tools listed in the skill. — allowed-tools có tác dụng trong lượt skill được gọi, không phải chỉ sau khi xong; context:fork không tự biến danh sách allow thành deny mọi tool khác.
- **`allowed-tools` needs wildcard patterns such as `Write*` and `Edit*` to work as a restriction, so bare tool names are not treated as a limit. Rewrite the entries on the skill with a trailing `*` so only those two tools can be called.**: `allowed-tools` needs wildcard patterns such as `Write*` and `Edit*` to work as a restriction, so bare tool names are not treated as a limit. Rewrite the entries on the skill with a trailing `*` so only those two tools can be called. — Tên tool trần được chấp nhận; thêm wildcard không biến danh sách cấp quyền thành cơ chế loại bỏ Bash.
- **`allowed-tools` only governs tools the user invokes directly, not tools Claude picks on its own during the run. Set `model: inherit` so the skill uses the session's model, which limits Claude's own tool choices to the listed tools.**: `allowed-tools` only governs tools the user invokes directly, not tools Claude picks on its own during the run. Set `model: inherit` so the skill uses the session's model, which limits Claude's own tool choices to the listed tools. — Phân biệt user/model gọi tool như mô tả không đúng; model:inherit chỉ chọn model, không giới hạn tool pool.

**Tham khảo:**

- [Extend Claude with skills](https://code.claude.com/docs/en/skills)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**listed tools permission, available pool, skill finishes running, needs wildcard patterns, user invokes directly[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q22 · single choice · — not answered

A developer wants Claude Code to implement a rate limiter for an internal API and wants to reduce the number of correction cycles needed afterward. Which opening approach best follows a test-driven iteration pattern?

- **A.** Ask Claude to build the limiter first, then write tests for throttling behavior, burst limits, and window resets, and share each failing test result back to refine the code before release.
- **B.** Ask Claude to draft a design document for throttle rules, burst limits, and reset windows first, then build the limiter and review the code against that document, refining it until it matches.
- ✅ **C.** Ask Claude to write tests for throttling behavior, burst limits, and window resets before the implementation, then build the limiter and share each failing test result to refine it.
- **D.** Ask Claude to build the limiter first, then exercise it by hand in the terminal with bursts, retries, and rate limit headers, and share each unexpected result back to refine the code.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Ask Claude to write tests for throttling behavior, burst limits, and window resets before the implementation, then build the limiter and share each failing test result to refine it.

Nội dung được khóa nguồn chọn: Ask Claude to write tests for throttling behavior, burst limits, and window resets before the implementation, then build the limiter and share each failing test result to refine it.. Test-driven opening (bắt đầu theo kiểm thử) viết kỳ vọng throttle, burst và reset trước implementation. Khi chạy kiểm thử, mỗi failure cung cấp phản hồi cụ thể cho vòng sửa, giúp đặc tả hành vi trước thay vì dùng test để hợp thức hóa code đã viết.

#### Vì sao các phương án khác không phù hợp?

- **Ask Claude to build the limiter first, then write tests for throttling behavior, burst limits, and window resets, and share each failing test result back to refine the code before release.**: Ask Claude to build the limiter first, then write tests for throttling behavior, burst limits, and window resets, and share each failing test result back to refine the code before release. — Viết test sau vẫn hữu ích nhưng không phải trình tự test-first được hỏi.
- **Ask Claude to build the limiter first, then exercise it by hand in the terminal with bursts, retries, and rate limit headers, and share each unexpected result back to refine the code.**: Ask Claude to build the limiter first, then exercise it by hand in the terminal with bursts, retries, and rate limit headers, and share each unexpected result back to refine the code. — Thử bằng tay có thể phát hiện lỗi nhưng không tạo bộ kỳ vọng lặp lại tự động trước khi cài đặt.
- **Ask Claude to draft a design document for throttle rules, burst limits, and reset windows first, then build the limiter and review the code against that document, refining it until it matches.**: Ask Claude to draft a design document for throttle rules, burst limits, and reset windows first, then build the limiter and review the code against that document, refining it until it matches. — Design doc giúp quyết định nhưng đối chiếu văn bản không thay việc chạy kiểm thử cho các biên thời gian và burst.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Ask Claude, Test-driven[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q23 · single choice · — not answered

A developer wants Claude to consistently answer as an experienced cybersecurity analyst regardless of the user question. Which prompt component should contain this instruction?

- **A.** Assistant response
- **B.** Retrieved document
- ✅ **C.** System prompt
- **D.** User message

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** System prompt

Vai trò chuyên gia an ninh cần áp dụng xuyên các câu hỏi, nên đặt trong system prompt là nơi phù hợp để định hướng hành vi và giọng trả lời. Điều đó không tự tạo chuyên môn thật hay bỏ yêu cầu kiểm chứng nội dung.

#### Vì sao các phương án khác không phù hợp?

- **User message**: User message chỉ biểu đạt yêu cầu lượt hiện tại và không phải nơi ổn định nhất cho persona toàn cuộc.
- **Assistant response**: Assistant response là đầu ra, không phải tầng cấu hình vai trò trước khi sinh.
- **Retrieved document**: Tài liệu truy hồi cung cấp bằng chứng, không nên tự trở thành chỉ dẫn persona có thẩm quyền.

**Tham khảo:**

- [Give Claude a role with a system prompt](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/system-prompts)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**prompt, User message, Assistant response, Retrieved document[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q24 · single choice · — not answered

A developer wants Claude to explain every reasoning step internally before answering. Why might this request be inappropriate?

- ✅ **A.** Internal reasoning should not be relied upon as an application feature.
- **B.** Temperature prevents explanations.
- **C.** JSON cannot contain reasoning.
- **D.** Claude requires GPU acceleration.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Internal reasoning should not be relied upon as an application feature.

Nội dung được khóa nguồn chọn: Internal reasoning should not be relied upon as an application feature.. Every internal reasoning step (mọi bước suy luận nội bộ) không phải giao diện ổn định để ứng dụng phụ thuộc. Có thể yêu cầu lời giải thích, giả định và bằng chứng hữu ích cho người dùng, nhưng không hứa cung cấp toàn bộ tiến trình nội bộ hoặc dùng nó như telemetry chính xác.

#### Vì sao các phương án khác không phù hợp?

- **Claude requires GPU acceleration.**: Claude requires GPU acceleration. — Hạ tầng GPU không giải thích giới hạn của yêu cầu phơi bày mọi bước suy luận nội bộ.
- **JSON cannot contain reasoning.**: JSON cannot contain reasoning. — JSON có thể chứa chuỗi giải thích; vấn đề là tính sẵn có và đáng tin của toàn bộ suy luận nội bộ.
- **Temperature prevents explanations.**: Temperature prevents explanations. — Temperature không cấm model giải thích; nó không quyết định quyền truy cập vào suy luận nội bộ.

**Tham khảo:**

- [Steering thinking](https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**application feature, reasoning step, GPU, JSON, Temperature prevents explanations[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q25 · single choice · — not answered

A developer wants to create a reusable behavior for performing extensive, multi-step codebase refactoring. The behavior needs to explore the codebase without polluting the main conversation's context window. Which extension mechanism should be used?

- **A.** A custom command in . claude/commands/.
- ✅ **B.** A skill defined in a SKILL.md file with context: fork in its frontmatter.
- **C.** A PostToolUse hook running a background Bash script.
- **D.** A project-scoped CLAUDE .md configuration file.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** A skill defined in a SKILL.md file with context: fork in its frontmatter.

Refactor nhiều bước cần hành vi tái dùng và vùng khám phá riêng. SKILL.md đóng gói quy trình; context:fork chạy nó trong subagent context thay vì bơm mọi đầu ra khảo sát vào hội thoại chính, nhưng vẫn cần cấp đủ dữ kiện cho tác vụ.

#### Vì sao các phương án khác không phù hợp?

- **A custom command in . claude/commands/.**: Custom command có thể tái dùng prompt, nhưng lựa chọn không nêu cơ chế context riêng.
- **A project-scoped CLAUDE .md configuration file.**: CLAUDE.md là hướng dẫn dự án chung, không phải tác vụ đa bước có ngữ cảnh độc lập.
- **A PostToolUse hook running a background Bash script.**: Hook sau tool phù hợp tự động hóa theo sự kiện, không thay quy trình refactor có reasoning.

**Tham khảo:**

- [Extend Claude with skills](https://code.claude.com/docs/en/skills)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**skill, context, claude, PostToolUse hook running[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q26 · single choice · — not answered

A legal-document review pipeline processes contracts where, in some cases, two clauses on different pages state contradictory terms for the same provision (for example, differing renewal notice periods). The model extracts a single value for the field without flagging the contradiction. What review-routing behavior should the team implement for this scenario?

- ✅ **A.** Send an extraction to human review when the document gives different values for the same field, whatever confidence the model reports for the single value it picked.
- **B.** Run a second, independent extraction pass with a reworded prompt, and send the field to human review when the two passes return different values for that field.
- **C.** Send an extraction to human review when the model's confidence score falls below a tuned threshold, and let higher-scoring values go straight to the final output.
- **D.** Have the pipeline keep the value from the earlier page as the controlling clause, and send the field to human review if that clause is missing or unreadable.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Send an extraction to human review when the document gives different values for the same field, whatever confidence the model reports for the single value it picked.

Nội dung được khóa nguồn chọn: Send an extraction to human review when the document gives different values for the same field, whatever confidence the model reports for the single value it picked.. Contradictory clauses for the same field (hai điều khoản mâu thuẫn cùng trường) là bằng chứng mơ hồ độc lập với confidence. Cần gắn cờ và chuyển người xem cả hai điều khoản thay vì chọn một giá trị rồi giấu phần tranh chấp.

#### Vì sao các phương án khác không phù hợp?

- **Send an extraction to human review when the model's confidence score falls below a tuned threshold, and let higher-scoring values go straight to the final output.**: Send an extraction to human review when the model's confidence score falls below a tuned threshold, and let higher-scoring values go straight to the final output. — Model có thể tự tin cao vào giá trị đã chọn dù bỏ qua điều khoản kia, nên threshold confidence không đủ.
- **Run a second, independent extraction pass with a reworded prompt, and send the field to human review when the two passes return different values for that field.**: Run a second, independent extraction pass with a reworded prompt, and send the field to human review when the two passes return different values for that field. — Hai pass có thể cùng chọn một điều khoản và cùng bỏ mâu thuẫn; bất đồng giữa pass không phải điều kiện duy nhất cần duyệt.
- **Have the pipeline keep the value from the earlier page as the controlling clause, and send the field to human review if that clause is missing or unreadable.**: Have the pipeline keep the value from the earlier page as the controlling clause, and send the field to human review if that clause is missing or unreadable. — Thứ tự trang không chứng minh điều khoản nào kiểm soát; tự áp ưu tiên trang sớm là quy tắc không có cơ sở trong đề.

**Tham khảo:**

- [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**document gives different, Contradictory, let higher-scoring values, independent extraction pass, controlling clause[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q27 · single choice · — not answered

A logistics company's bill-of-lading extraction pipeline shows 94% field accuracy in aggregate. A new architect discovers that the 'weight' field is correct only 70% of the time specifically when the source document's units are ambiguous (for example, a number with no unit label present). All other conditions for the weight field exceed 95%. What review policy should be applied to the weight field going forward?

- ✅ **A.** Send weight values to a human reviewer when the document gives no clear unit, and let weights with a clearly stated unit continue to the output without review.
- **B.** Review a fixed random sample of weight values across the whole pipeline, sized to the overall 94% accuracy, and treat documents with missing units like the rest.
- **C.** Move weight extraction to manual entry by staff for the full set of bills of lading, and stop using the model for that field whether or not a unit is given.
- **D.** Add a prompt rule that assigns the most common unit from past documents to a bare weight number, and release those values to the output without a reviewer.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Send weight values to a human reviewer when the document gives no clear unit, and let weights with a clearly stated unit continue to the output without review.

Nội dung được khóa nguồn chọn: Send weight values to a human reviewer when the document gives no clear unit, and let weights with a clearly stated unit continue to the output without review.. 70% specifically with ambiguous units (70% khi mơ hồ đơn vị) là lỗi theo điều kiện, bị tỷ lệ gộp 94% che. Định tuyến trường weight có đơn vị không rõ sang review tập trung nguồn lực đúng nhóm đã chứng minh rủi ro; nhóm rõ đơn vị vẫn cần giám sát lấy mẫu, không phải tuyên bố hoàn hảo.

#### Vì sao các phương án khác không phù hợp?

- **Review a fixed random sample of weight values across the whole pipeline, sized to the overall 94% accuracy, and treat documents with missing units like the rest.**: Review a fixed random sample of weight values across the whole pipeline, sized to the overall 94% accuracy, and treat documents with missing units like the rest. — Ngẫu nhiên theo trung bình 94% không ưu tiên nhóm chỉ đạt 70%, nên bỏ qua thông tin phân tầng vừa phát hiện.
- **Move weight extraction to manual entry by staff for the full set of bills of lading, and stop using the model for that field whether or not a unit is given.**: Move weight extraction to manual entry by staff for the full set of bills of lading, and stop using the model for that field whether or not a unit is given. — Chuyển toàn bộ weight sang nhập tay lãng phí việc model làm tốt ở nhóm rõ đơn vị.
- **Add a prompt rule that assigns the most common unit from past documents to a bare weight number, and release those values to the output without a reviewer.**: Add a prompt rule that assigns the most common unit from past documents to a bare weight number, and release those values to the output without a reviewer. — Đoán đơn vị phổ biến thay bằng chứng trong nguồn, có thể biến mơ hồ thành giá trị sai được xuất thẳng.

**Tham khảo:**

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**stated unit continue, specifically, weight values across, Move weight extraction, bare weight number[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q28 · single choice · — not answered

A new user's first message is "Set up my focus music," This could mean configure preferences, create a playlist, or play music immediately. Your system supports all three actions. What's the effective approach?

- **A.** Play popular focus tracks Immediately and let the user redirect if needed
- **B.** Create a new "Focus" playlist with curated tracks and notify the user it's ready.
- **C.** Start preference configuration by asking about genres, temps, and artists they prefer for focus.
- ✅ **D.** Ask one clarifying question about action type: play now or configure for later

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Ask one clarifying question about action type: play now or configure for later

Hỏi một câu phân biệt phát ngay với thiết lập để dùng sau. Mơ hồ đang làm thay đổi hành động yêu cầu nên một câu ngắn tránh mở nhầm luồng.

#### Vì sao các phương án khác không phù hợp?

- **Create a new "Focus" playlist with curated tracks and notify the user it's ready.**: Tạo playlist tự giả định hành động và có thể tạo trùng thứ người dùng chỉ muốn phát.
- **Play popular focus tracks Immediately and let the user redirect if needed**: Phát ngay tạo tác động bên ngoài trước khi xác định người dùng có yêu cầu phát không.
- **Start preference configuration by asking about genres, temps, and artists they prefer for focus.**: Hỏi thể loại và nghệ sĩ giả định đang cấu hình, thêm chi tiết trước khi rõ hành động chính.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**clarifying question about, curated tracks, Immediately, Start preference configuration[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q29 · single choice · — not answered

A new user's first message is "Set up my focus music," This could mean configure preferences, create a playlist, or play music immediately. 

Your system supports all three actions. 

What's the effective approach?

- **A.** Create a new "Focus" playlist with curated tracks and notify the user it's ready.
- ✅ **B.** Ask one clarifying question about action type: play now or configure for later
- **C.** Play popular focus tracks Immediately and let the user redirect if needed
- **D.** Start preference configuration by asking about genres, temps, and artists they prefer for focus.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Ask one clarifying question about action type: play now or configure for later

Hỏi một câu về loại hành động phân biệt bật nhạc ngay với cấu hình hoặc tạo playlist; đây là mơ hồ mục tiêu, chưa chỉ là thiếu sở thích.

#### Vì sao các phương án khác không phù hợp?

- **Create a new "Focus" playlist with curated tracks and notify the user it's ready.**: Tạo playlist tự chọn một trong ba ý định chưa xác nhận.
- **Play popular focus tracks Immediately and let the user redirect if needed**: Bật nhạc ngay cũng tự quyết hành động người dùng chưa chọn.
- **Start preference configuration by asking about genres, temps, and artists they prefer for focus.**: Hỏi thể loại mặc định rằng người dùng đang cấu hình.

**Tham khảo:**

- [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**clarifying question about, curated tracks, Immediately, Start preference configuration[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q30 · single choice · — not answered

A product architect wants Claude Code to build a real-time collaborative document editor, a domain the architect has not built in before. Before any implementation starts, the architect wants to surface cache invalidation strategy, conflict resolution approach, and failure handling considerations that might not be obvious up front. What technique should the architect use?

- ✅ **A.** Give Claude a brief description of the feature and have it interview the architect with the AskUserQuestion tool about technical approach, edge cases and design tradeoffs, then write up the spec from the answers.
- **B.** Draft the full written specification yourself after researching how collaborative editors work, covering each design decision you can identify, then give it to Claude as a fixed set of instructions to implement.
- **C.** Pick a mature, well-regarded open-source collaborative editor and have Claude replicate its architecture, then review the copied caching, conflict and failure patterns to decide which of them fit this product.
- **D.** Have Claude build a minimal working collaborative editor first, then use the bugs and edge cases found in manual testing to decide the caching, conflict and failure design, revising the code as issues appear.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Give Claude a brief description of the feature and have it interview the architect with the AskUserQuestion tool about technical approach, edge cases and design tradeoffs, then write up the spec from the answers.

Nội dung được khóa nguồn chọn: Give Claude a brief description of the feature and have it interview the architect with the AskUserQuestion tool about technical approach, edge cases and design tradeoffs, then write up the spec from the answers.. Unfamiliar domain before implementation (miền chưa quen trước khi viết mã) cần khai thác các quyết định chưa được nghĩ tới. Interview bằng câu hỏi về cache, xung đột và failure giúp người thiết kế làm rõ tradeoff rồi ghi thành spec có thể kiểm tra, thay vì code hóa giả định chưa thống nhất.

#### Vì sao các phương án khác không phù hợp?

- **Draft the full written specification yourself after researching how collaborative editors work, covering each design decision you can identify, then give it to Claude as a fixed set of instructions to implement.**: Draft the full written specification yourself after researching how collaborative editors work, covering each design decision you can identify, then give it to Claude as a fixed set of instructions to implement. — Tự viết spec cố định có thể bỏ các điểm mù mà chính yêu cầu muốn model giúp tìm ra.
- **Have Claude build a minimal working collaborative editor first, then use the bugs and edge cases found in manual testing to decide the caching, conflict and failure design, revising the code as issues appear.**: Have Claude build a minimal working collaborative editor first, then use the bugs and edge cases found in manual testing to decide the caching, conflict and failure design, revising the code as issues appear. — Dùng bug của prototype để quyết định sau không đáp ứng trước implementation và có thể tốn sửa kiến trúc.
- **Pick a mature, well-regarded open-source collaborative editor and have Claude replicate its architecture, then review the copied caching, conflict and failure patterns to decide which of them fit this product.**: Pick a mature, well-regarded open-source collaborative editor and have Claude replicate its architecture, then review the copied caching, conflict and failure patterns to decide which of them fit this product. — Kiến trúc mã nguồn mở là tài liệu tham khảo, nhưng sao chép nó không xác minh yêu cầu, tải và ràng buộc riêng của sản phẩm.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Give Claude, AskUserQuestion, implementation, written specification yourself, Have Claude[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q31 · single choice · — not answered

A prompt asks Claude to produce Markdown tables. Which addition MOST increases consistency?

- ✅ **A.** Specify exact column names.
- **B.** Increase randomness.
- **C.** Remove formatting instructions.
- **D.** Omit examples.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Specify exact column names.

Nội dung được khóa nguồn chọn: Specify exact column names.. Exact column names (tên cột chính xác) biến yêu cầu Markdown table thành cấu trúc có thể kiểm tra. Model không phải tự đoán tiêu đề hoặc số cột; vẫn nên nêu cách xử lý ô thiếu nếu downstream yêu cầu nhất quán hơn.

#### Vì sao các phương án khác không phù hợp?

- **Increase randomness.**: Increase randomness. — Tăng randomness không cố định schema bảng và có thể làm format biến thiên hơn.
- **Remove formatting instructions.**: Remove formatting instructions. — Bỏ chỉ dẫn định dạng làm mất yêu cầu vốn cần được xác định rõ hơn.
- **Omit examples.**: Omit examples. — Bỏ ví dụ không bổ sung cấu trúc; ví dụ có thể hỗ trợ nếu nó thể hiện đúng các cột.

**Tham khảo:**

- [Increase output consistency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Specify exact column, Markdown, Increase randomness, Remove formatting instructions, Omit examples[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q32 · single choice · — not answered

A quicktechie.com developer needs Claude to implement a distributed caching mechanism in an unfamiliar domain. To ensure edge cases are handled before implementation begins, the developer prompts: "Ask me 3 questions to surface potential design flaws or failure modes before you start." What is this iterative refinement technique called?

- ✅ **A.** The Interview Pattern
- **B.** Concrete Transformation
- **C.** The Generator-Verifier Pattern
- **D.** Sequential Decomposition

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The Interview Pattern

Yêu cầu Claude hỏi trước về rủi ro và giả định là kỹ thuật phỏng vấn để làm rõ thiết kế trước khi viết mã. Ba câu hỏi nhằm khai thác thông tin người dùng chưa chủ động nêu; đây là tên mẫu thực hành, không phải một lệnh API riêng.

#### Vì sao các phương án khác không phù hợp?

- **The Generator-Verifier Pattern**: Generator-verifier tách sinh và kiểm tra sản phẩm, không mô tả hỏi làm rõ trước.
- **Sequential Decomposition**: Sequential decomposition chia tác vụ thành bước, không nhất thiết phỏng vấn người dùng.
- **Concrete Transformation**: Concrete transformation là đổi đầu vào cụ thể, không phải khai thác giả định thiết kế.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Interview Pattern, Claude, Generator-Verifier Pattern, Sequential Decomposition, Concrete Transformation[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q33 · single choice · — not answered

A refund workflow requires that process_refund always be called with the exact customer_id captured by an earlier verified get_customer call, never a value the model retypes from the conversation. A PreToolUse hook already blocks the call when no verified ID exists in session state. What should the hook do once a verified ID is present, to prevent the model from substituting a different ID string?

- **A.** Return permissionDecision "ask" with a prompt showing the verified ID, so a reviewer compares it with the model's customer_id and approves each refund call
- ✅ **B.** Return permissionDecision "allow" with updatedInput that replaces customer_id with the verified ID from session state, so the refund runs with the stored value
- **C.** Return permissionDecision "allow" with no updatedInput, so the refund runs with the customer_id the model supplied once session state holds a verified ID
- **D.** Return permissionDecision "deny" with a reason giving the verified ID, so the model retries process_refund and passes the customer_id from that message

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return permissionDecision "allow" with updatedInput that replaces customer_id with the verified ID from session state, so the refund runs with the stored value

Nội dung được khóa nguồn chọn: Return permissionDecision "allow" with updatedInput that replaces customer_id with the verified ID from session state, so the refund runs with the stored value. Exact verified customer_id, never retyped (ID đã xác minh, không gõ lại) cần ràng buộc bằng dữ liệu thực thi. updatedInput thay giá trị model gửi bằng ID trong state trước khi process_refund chạy; permissionDecision cho phép thao tác sau khi input được sửa có kiểm soát.

#### Vì sao các phương án khác không phù hợp?

- **Return permissionDecision "allow" with no updatedInput, so the refund runs with the customer_id the model supplied once session state holds a verified ID**: Return permissionDecision "allow" with no updatedInput, so the refund runs with the customer_id the model supplied once session state holds a verified ID — Chỉ allow khi có ID trong state vẫn để tool dùng chuỗi khác do model đưa vào.
- **Return permissionDecision "ask" with a prompt showing the verified ID, so a reviewer compares it with the model's customer_id and approves each refund call**: Return permissionDecision "ask" with a prompt showing the verified ID, so a reviewer compares it with the model's customer_id and approves each refund call — Hỏi người duyệt có thể kiểm tra thủ công nhưng không tạo ràng buộc tự động giữa ID đã xác minh và input thực tế.
- **Return permissionDecision "deny" with a reason giving the verified ID, so the model retries process_refund and passes the customer_id from that message**: Return permissionDecision "deny" with a reason giving the verified ID, so the model retries process_refund and passes the customer_id from that message — Deny kèm ID lại dựa vào việc model sao chép đúng ở lần retry, trái yêu cầu never retypes.

**Tham khảo:**

- [Intercept and control agent behavior with hooks](https://code.claude.com/docs/en/agent-sdk/hooks)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**ID[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q34 · single choice · — not answered

A release pipeline calls `claude -p --output-format json "summarize the changes in this release"` and pipes the result to a script that reads `.result`. Finance now also wants each invocation's per-model API spend recorded for cost tracking, without adding any new flags. Where does that information already appear?

- **A.** The final result event of --output-format stream-json, which carries the cost totals and requires --verbose to be set
- **B.** The Claude Console usage page, which breaks down spend by model and can be checked once the run has finished
- ✅ **C.** The JSON object on stdout, which carries total_cost_usd and a modelUsage map with a cost figure for each model
- **D.** The session transcript .jsonl under ~/.claude/projects, which records token usage for each model call in the run

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The JSON object on stdout, which carries total_cost_usd and a modelUsage map with a cost figure for each model

Nội dung được khóa nguồn chọn: The JSON object on stdout, which carries total_cost_usd and a modelUsage map with a cost figure for each model. Without adding flags (không thêm cờ) cần đọc metadata vốn có của kết quả --output-format json. total_cost_usd là tổng ước tính, modelUsage có costUSD theo model; không chỉ đọc .result vì đó là phần nội dung. Cần đối chiếu phiên bản và hiểu đây là số ước tính phía client, có thể khác hóa đơn.

#### Vì sao các phương án khác không phù hợp?

- **The Claude Console usage page, which breaks down spend by model and can be checked once the run has finished**: The Claude Console usage page, which breaks down spend by model and can be checked once the run has finished — Console có số liệu sử dụng nhưng không phải dữ liệu đã có ngay trong stdout cho script hiện tại.
- **The final result event of --output-format stream-json, which carries the cost totals and requires --verbose to be set**: The final result event of --output-format stream-json, which carries the cost totals and requires --verbose to be set — Chuyển stream-json và thêm verbose vi phạm không thêm cờ; không cần đổi định dạng để lấy metadata hiện có.
- **The session transcript .jsonl under ~/.claude/projects, which records token usage for each model call in the run**: The session transcript .jsonl under ~/.claude/projects, which records token usage for each model call in the run — Transcript có thể hỗ trợ phân tích nhưng không trực tiếp đáp ứng đọc tổng và theo model từ object JSON hiện có.

**Tham khảo:**

- [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference)
- [Track cost and usage](https://code.claude.com/docs/en/agent-sdk/cost-tracking)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**The JSON, json, Claude Console usage, records token usage[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q35 · single choice · — not answered

A retail organization observes that Claude occasionally gives different wording when summarizing identical customer reviews. The summaries remain accurate. What is the MOST likely explanation?

- **A.** Retrieval failed.
- **B.** Claude is malfunctioning.
- **C.** The API returned cached responses.
- ✅ **D.** Large language models are probabilistic.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Large language models are probabilistic.

Nội dung được khóa nguồn chọn: Large language models are probabilistic.. Different wording while accurate (khác cách diễn đạt nhưng vẫn đúng) là biến thiên bình thường của sinh văn bản xác suất. Nhiều chuỗi từ có thể diễn đạt cùng ý; độ đa dạng câu chữ không tự chứng minh lỗi dữ kiện hoặc lỗi API.

#### Vì sao các phương án khác không phù hợp?

- **Claude is malfunctioning.**: Claude is malfunctioning. — Không có suy giảm độ đúng được nêu; thay đổi từ ngữ không đủ kết luận hỏng hệ thống.
- **The API returned cached responses.**: The API returned cached responses. — Prompt caching tái sử dụng tính toán đầu vào, không giải thích việc trả nhiều cách diễn đạt như cache nguyên câu trả lời.
- **Retrieval failed.**: Retrieval failed. — Đề không đưa dấu hiệu truy xuất thất bại; nội dung vẫn đúng.

**Tham khảo:**

- [Increase output consistency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Large language models, Different wording, API, malfunctioning, The API, Retrieval failed[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q36 · single choice · — not answered

A reviewer is designing an agentic code review for a pull request that touches 40 files across a monorepo. Reviewers have noticed that when a single pass tries to hold all 40 files in context at once, subtle cross-file issues are missed and comments become generic. What restructuring addresses this attention dilution problem?

- **A.** Keep one pass over the diff, but have the model rank the files by risk first, then spend its review effort on the highest-risk ones
- ✅ **B.** Review each file in its own pass for local issues, then run a second pass over those findings to check how the files interact
- **C.** Run one pass over the diff several times with the file order shuffled each time, then keep the comments that recur across runs
- **D.** Move the review to a model with a larger context window, so the full diff is read in one sitting without being truncated

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Review each file in its own pass for local issues, then run a second pass over those findings to check how the files interact

Nội dung được khóa nguồn chọn: Review each file in its own pass for local issues, then run a second pass over those findings to check how the files interact. Attention dilution (loãng chú ý) khi nhét bốn mươi file vào một pass cần chia phạm vi rồi tích hợp. Pass theo file xử lý local issues; pass liên file kiểm tra quan hệ và hòa giải finding, phải có quyền đọc mã cần thiết chứ không chỉ tóm tắt nhận xét.

#### Vì sao các phương án khác không phù hợp?

- **Move the review to a model with a larger context window, so the full diff is read in one sitting without being truncated**: Move the review to a model with a larger context window, so the full diff is read in one sitting without being truncated — Context lớn hơn chứa đủ văn bản không bảo đảm chú ý tới tương tác tinh vi.
- **Keep one pass over the diff, but have the model rank the files by risk first, then spend its review effort on the highest-risk ones**: Keep one pass over the diff, but have the model rank the files by risk first, then spend its review effort on the highest-risk ones — Ưu tiên rủi ro giúp phân bổ nhưng vẫn giữ một pass phải mang toàn bộ context và có thể bỏ file ít nổi bật.
- **Run one pass over the diff several times with the file order shuffled each time, then keep the comments that recur across runs**: Run one pass over the diff several times with the file order shuffled each time, then keep the comments that recur across runs — Lặp rồi giữ finding xuất hiện thường xuyên có thể loại lỗi tinh vi chỉ một pass phát hiện đúng, mà chưa có bước xác minh liên file.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**second pass over, Attention dilution, larger context window, its review effort, file order shuffled[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q37 · single choice · — not answered

A security audit requires updating your authentication library from v2 to v3. The migration guide documents breaking changes: authenticate() now returns a Promise instead of accepting a callback, the User type has restructured fields, and three deprecated methods were removed. Grep shows the library is imported in 45 files across several modules. What's the most effective approach?

- **A.** Create a custom slash command encapsulating the migration transformations, then execute it against each file without prior codebase exploration.
- **B.** Update the dependency version, run the test suite, and use Claude Code to fix each failure as it appears.
- ✅ **C.** Enter plan mode to explore library usage across modules, map affected code paths, then create a migration strategy before implementing.
- **D.** Paste the migration guide's breaking changes into your prompt and use direct execution to update all usages across the 45 files.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Enter plan mode to explore library usage across modules, map affected code paths, then create a migration strategy before implementing.

Dùng plan mode xem thư viện được dùng qua module và ánh xạ đổi callback sang Promise, đổi kiểu trước triển khai. Migration phá tương thích qua bốn mươi lăm tệp cần thứ tự theo phụ thuộc.

#### Vì sao các phương án khác không phù hợp?

- **Paste the migration guide's breaking changes into your prompt and use direct execution to update all usages across the 45 files.**: Sửa trực tiếp từ hướng dẫn dán vào có thể bỏ wrapper và nơi dùng downstream riêng của repository.
- **Update the dependency version, run the test suite, and use Claude Code to fix each failure as it appears.**: Đổi dependency rồi sửa test hỏng dựa vào độ phủ test để tìm mọi luồng bị vỡ.
- **Create a custom slash command encapsulating the migration transformations, then execute it against each file without prior codebase exploration.**: Lệnh biến đổi lặp giả định cách dùng đồng nhất trước khi biết thư viện thực sự được tích hợp ra sao.

**Tham khảo:**

- [Common workflows](https://code.claude.com/docs/en/common-workflows)
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**strategy before implementing, breaking changes, Claude Code, slash command encapsulating[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q38 · single choice · — not answered

A team building a resume-parsing tool wants to guarantee that structured candidate data is extracted via a `parse_resume` tool on the current turn. They also want to know whether Claude can include natural-language reasoning about ambiguous resume sections before that tool call. Which `tool_choice` configuration should be used to guarantee the `parse_resume` call, and what does Anthropic documentation state about natural-language commentary before a forced tool call?

- **A.** `tool_choice: {"type": "any"}`, because `any` allows Claude to freely mix natural-language commentary with the forced tool call in the same response
- ✅ **B.** `tool_choice: {"type": "tool", "name": "parse_resume"}`, because this is the documented way to force the specific tool; the trade-off is that forced tool use suppresses natural-language text before the tool call
- **C.** `tool_choice: {"type": "auto"}`, combined with an explicit user-message instruction to use the `parse_resume` tool and share any relevant reasoning as text
- **D.** `tool_choice: {"type": "none"}`, so Claude can freely decide in text whether to also produce a `parse_resume` tool call afterward

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** `tool_choice: {"type": "tool", "name": "parse_resume"}`, because this is the documented way to force the specific tool; the trade-off is that forced tool use suppresses natural-language text before the tool call

Nội dung được khóa nguồn chọn: `tool_choice: {"type": "tool", "name": "parse_resume"}`, because this is the documented way to force the specific tool; the trade-off is that forced tool use suppresses natural-language text before the tool call. Guarantee parse_resume on this turn (bắt buộc đúng tool) hướng tới tool_choice type tool với tên cụ thể, khi model/settings hỗ trợ. Tài liệu nêu forced tool use bắt đầu bằng tool_use, không có lời giải thích tự nhiên trước đó; auto cho phép giải thích nhưng không bảo đảm gọi đúng tool.

#### Vì sao các phương án khác không phù hợp?

- **`tool_choice: {"type": "auto"}`, combined with an explicit user-message instruction to use the `parse_resume` tool and share any relevant reasoning as text**: `tool_choice: {"type": "auto"}`, combined with an explicit user-message instruction to use the `parse_resume` tool and share any relevant reasoning as text — auto cộng chỉ dẫn là ưu tiên hành vi, không phải cơ chế bắt buộc tool ở lượt hiện tại.
- **`tool_choice: {"type": "any"}`, because `any` allows Claude to freely mix natural-language commentary with the forced tool call in the same response**: `tool_choice: {"type": "any"}`, because `any` allows Claude to freely mix natural-language commentary with the forced tool call in the same response — any không ép parse_resume cụ thể và forced modes không cho tự do chèn lời giải thích trước tool như mô tả.
- **`tool_choice: {"type": "none"}`, so Claude can freely decide in text whether to also produce a `parse_resume` tool call afterward**: `tool_choice: {"type": "none"}`, so Claude can freely decide in text whether to also produce a `parse_resume` tool call afterward — none cấm tool use, không thể bảo đảm parse_resume xuất hiện sau một câu trả lời.

**Cần xem lại:** Cần ràng buộc model/thinking/API hỗ trợ forced tool choice; một số cấu hình hiện không hỗ trợ tool/any. Giữ khóa theo hành vi được tài liệu mô tả cho cấu hình có hỗ trợ.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**suppresses natural-language text, explicit user-message instruction, natural-language commentary, tool call afterward[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q39 · single choice · — not answered

A team has used Claude Code for six months. Every long-time teammate reports that Claude consistently follows the team's commit message format and test-running conventions. A new engineer clones the repository fresh, and for them Claude ignores those conventions entirely. The CLAUDE.md file committed to the repository is present but empty, and the repository contains no other instruction files. What is the most likely reason the conventions reach the long-time teammates but not the new engineer?

- ✅ **A.** The rules sit in each teammate's personal ~/.claude/CLAUDE.md, outside the repository, so cloning never brings them to the new engineer's machine.
- **B.** The project CLAUDE.md imports the rules with @-imports that need a one-time approval from each user, so the new engineer's session skips them.
- **C.** Claude Code loads a project CLAUDE.md only once /init has run in the clone, so the new engineer's committed copy of the file stays unread.
- **D.** A .gitignore entry covers CLAUDE.md files, so the new engineer's clone never receives the project file and Claude Code starts with no repository rules.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The rules sit in each teammate's personal ~/.claude/CLAUDE.md, outside the repository, so cloning never brings them to the new engineer's machine.

Nội dung được khóa nguồn chọn: The rules sit in each teammate's personal ~/.claude/CLAUDE.md, outside the repository, so cloning never brings them to the new engineer's machine.. Empty committed CLAUDE.md và chỉ người cũ biết quy ước hướng tới chỉ dẫn nằm ngoài repository. ~/.claude/CLAUDE.md của từng người không đi theo clone, nên người mới thiếu cùng nội dung; muốn chia sẻ, đưa quy ước vào file project có quản lý phiên bản.

#### Vì sao các phương án khác không phù hợp?

- **Claude Code loads a project CLAUDE.md only once /init has run in the clone, so the new engineer's committed copy of the file stays unread.**: Claude Code loads a project CLAUDE.md only once /init has run in the clone, so the new engineer's committed copy of the file stays unread. — Không cần chạy /init mới đọc một CLAUDE.md hiện có; đề cũng nói file project rỗng.
- **A .gitignore entry covers CLAUDE.md files, so the new engineer's clone never receives the project file and Claude Code starts with no repository rules.**: A .gitignore entry covers CLAUDE.md files, so the new engineer's clone never receives the project file and Claude Code starts with no repository rules. — File đã tracked và được đề xác nhận có trong clone; gitignore không giải thích việc nó có mặt nhưng rỗng.
- **The project CLAUDE.md imports the rules with @-imports that need a one-time approval from each user, so the new engineer's session skips them.**: The project CLAUDE.md imports the rules with @-imports that need a one-time approval from each user, so the new engineer's session skips them. — File project rỗng nên không có @-imports nào để chờ phê duyệt.

**Tham khảo:**

- [How Claude remembers your project](https://code.claude.com/docs/en/memory)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**claude, Claude Code[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q40 · single choice · — not answered

A team is choosing between two integration approaches for a new payment provider: one requires a new message queue and asynchronous worker fleet, the other requires synchronous calls from existing services with added retry logic. Each has different infrastructure and operational tradeoffs, and the team has not yet decided which to pursue. What is the most appropriate way to proceed with Claude Code?

- ✅ **A.** Use plan mode to have Claude read the existing services and compare both options on operational cost and risk, then report back before code is written
- **B.** Use direct execution to have Claude build the queue-based and synchronous options on separate branches, then compare the pull requests and keep one
- **C.** Use plan mode to have Claude draft a detailed design for the queue-based option, then treat that design as the team's chosen direction
- **D.** Use direct execution to have Claude estimate which option adds fewer new files and modules, then implement the smaller one and revisit if needed

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use plan mode to have Claude read the existing services and compare both options on operational cost and risk, then report back before code is written

Nội dung được khóa nguồn chọn: Use plan mode to have Claude read the existing services and compare both options on operational cost and risk, then report back before code is written. Team has not decided (nhóm chưa quyết định) cần so sánh kiến trúc trước cam kết implementation. Plan mode đọc dịch vụ hiện có và trình bày chi phí vận hành, rủi ro của queue/worker so với sync/retry giúp nhóm chọn có căn cứ.

#### Vì sao các phương án khác không phù hợp?

- **Use plan mode to have Claude draft a detailed design for the queue-based option, then treat that design as the team's chosen direction**: Use plan mode to have Claude draft a detailed design for the queue-based option, then treat that design as the team's chosen direction — Thiết kế chi tiết một phương án rồi mặc nhiên chọn nó bỏ qua so sánh hai lựa chọn của nhóm.
- **Use direct execution to have Claude build the queue-based and synchronous options on separate branches, then compare the pull requests and keep one**: Use direct execution to have Claude build the queue-based and synchronous options on separate branches, then compare the pull requests and keep one — Xây cả hai hệ thống trước khi quyết định tốn công và có thể phát sinh thay đổi hạ tầng chưa cần.
- **Use direct execution to have Claude estimate which option adds fewer new files and modules, then implement the smaller one and revisit if needed**: Use direct execution to have Claude estimate which option adds fewer new files and modules, then implement the smaller one and revisit if needed — Số file ít hơn không đo đầy đủ độ tin cậy, độ trễ hoặc gánh nặng vận hành của tích hợp thanh toán.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**existing services, then report back before, s chosen direction, synchronous options, have Claude estimate[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q41 · single choice · — not answered

A team wants to reduce hallucinations without significantly changing application logic. Which improvement should be implemented FIRST?

- **A.** Shorten all outputs.
- ✅ **B.** Add reliable retrieval sources.
- **C.** Remove role instructions.
- **D.** Raise temperature.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add reliable retrieval sources.

Nội dung được khóa nguồn chọn: Add reliable retrieval sources.. Reliable retrieval sources (nguồn truy xuất đáng tin) bổ sung bằng chứng mà câu trả lời có thể dựa vào. Trong các lựa chọn đã cho, đây là thay đổi trực tiếp nhất đối với thiếu căn cứ; vẫn cần kiểm tra nguồn và không bảo đảm loại hết hallucination.

#### Vì sao các phương án khác không phù hợp?

- **Raise temperature.**: Raise temperature. — Tăng temperature làm đầu ra đa dạng hơn chứ không bổ sung chứng cứ.
- **Shorten all outputs.**: Shorten all outputs. — Câu trả lời ngắn vẫn có thể chứa dữ kiện bịa; giới hạn độ dài không xác minh sự thật.
- **Remove role instructions.**: Remove role instructions. — Bỏ vai trò không tạo nguồn kiểm chứng và có thể làm yêu cầu tác vụ kém rõ.

**Tham khảo:**

- [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**reliable retrieval sources, Raise temperature, Shorten all outputs, Remove role instructions[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q42 · single choice · — not answered

A team's automated PR-review prompt currently instructs Claude to "check that comments are accurate." The category produces a high volume of false positives on trivial phrasing nitpicks, and developers have started ignoring its output. An architect is rewriting the instruction to raise precision. Which replacement instruction best applies the principle of explicit criteria over vague instructions?

- **A.** Flag a comment only when it departs from the team's style guide or leaves out detail a reader needs, such as a docstring with no description of its parameters, and propose a rewritten version that fixes the gap.
- ✅ **B.** Flag a comment only when it states a specific behavior that the code contradicts, such as a docstring saying a function returns None when the function returns a value on each path, and cite the line of code that conflicts with it.
- **C.** Flag a comment only when the problem is significant enough to deserve developer attention, such as wording that could mislead a maintainer into introducing a bug, and skip minor differences in how things are phrased.
- **D.** Flag a comment only when you are highly confident it is wrong, such as one describing a method that appears to be missing from the codebase, and drop borderline cases rather than reporting them with a lower confidence rating.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Flag a comment only when it states a specific behavior that the code contradicts, such as a docstring saying a function returns None when the function returns a value on each path, and cite the line of code that conflicts with it.

Nội dung được khóa nguồn chọn: Flag a comment only when it states a specific behavior that the code contradicts, such as a docstring saying a function returns None when the function returns a value on each path, and cite the line of code that conflicts with it.. Explicit criteria (tiêu chí cụ thể) cần một mâu thuẫn kiểm chứng được giữa phát biểu của comment và hành vi code. Yêu cầu dẫn dòng code trái với comment biến nhận xét thành lỗi có bằng chứng, giảm nitpick về câu chữ không ảnh hưởng tính đúng.

#### Vì sao các phương án khác không phù hợp?

- **Flag a comment only when you are highly confident it is wrong, such as one describing a method that appears to be missing from the codebase, and drop borderline cases rather than reporting them with a lower confidence rating.**: Flag a comment only when you are highly confident it is wrong, such as one describing a method that appears to be missing from the codebase, and drop borderline cases rather than reporting them with a lower confidence rating. — Độ tin cậy cao vẫn là tiêu chí chủ quan; một method có vẻ thiếu cần được tìm kiểm chứng chứ không chỉ dựa vào cảm giác chắc chắn.
- **Flag a comment only when it departs from the team's style guide or leaves out detail a reader needs, such as a docstring with no description of its parameters, and propose a rewritten version that fixes the gap.**: Flag a comment only when it departs from the team's style guide or leaves out detail a reader needs, such as a docstring with no description of its parameters, and propose a rewritten version that fixes the gap. — Style hoặc thiếu mô tả tham số là chất lượng tài liệu khác với phát biểu sai hành vi, nên vẫn tạo nhóm nitpick hiện tại.
- **Flag a comment only when the problem is significant enough to deserve developer attention, such as wording that could mislead a maintainer into introducing a bug, and skip minor differences in how things are phrased.**: Flag a comment only when the problem is significant enough to deserve developer attention, such as wording that could mislead a maintainer into introducing a bug, and skip minor differences in how things are phrased. — Significant và could mislead còn mơ hồ, chưa đưa phép kiểm cụ thể hay yêu cầu chứng cứ.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**function returns None, Explicit criteria, borderline cases rather, leaves out detail, deserve developer attention[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q43 · single choice · — not answered

A tool description reads "Updates a customer record with given fields." In practice, the model frequently passes fields that don't exist on the schema, and it's unclear whether partial updates are supported. What documentation gap explains this failure mode?

- ✅ **A.** The description lists no valid fields and does not say if a partial set of fields is accepted, so the model improvises inputs the schema rejects.
- **B.** The schema marks fields as optional, which the model handles poorly, so the description should require a full set of fields on each call.
- **C.** The schema's camelCase field names clash with the model's snake_case habits, so it sends field names that are not defined on the schema.
- **D.** The tool is declared after the read-only tools in the list, so the model gives it lower priority and fills in fields the schema does not define.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The description lists no valid fields and does not say if a partial set of fields is accepted, so the model improvises inputs the schema rejects.

Nội dung được khóa nguồn chọn: The description lists no valid fields and does not say if a partial set of fields is accepted, so the model improvises inputs the schema rejects.. Valid fields và partial update semantics đang vắng trong mô tả. Model phải biết tên trường được hỗ trợ và việc thiếu trường nghĩa là giữ nguyên hay lỗi; schema và mô tả rõ giúp tránh tự sáng tác input.

#### Vì sao các phương án khác không phù hợp?

- **The schema's camelCase field names clash with the model's snake_case habits, so it sends field names that are not defined on the schema.**: The schema's camelCase field names clash with the model's snake_case habits, so it sends field names that are not defined on the schema. — Không có bằng chứng camelCase bị hỗ trợ kém; nguyên nhân nêu rõ là thiếu tài liệu về input.
- **The tool is declared after the read-only tools in the list, so the model gives it lower priority and fills in fields the schema does not define.**: The tool is declared after the read-only tools in the list, so the model gives it lower priority and fills in fields the schema does not define. — Thứ tự trong danh sách không giải thích việc thiếu tên trường và quy tắc cập nhật một phần.
- **The schema marks fields as optional, which the model handles poorly, so the description should require a full set of fields on each call.**: The schema marks fields as optional, which the model handles poorly, so the description should require a full set of fields on each call. — Ép đầy đủ mọi trường thay đổi hợp đồng thao tác và có thể gây ghi đè không cần thiết, thay vì mô tả đúng hợp đồng hiện tại.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**description lists no valid, camelCase field names, read-only tools, description[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q44 · single choice · — not answered

A user expands the research system beyond its original web-search agent by adding specialized data sources. A financial API agent returns structured JSON containing revenue, margins, and growth rates. A news-monitoring agent returns prose summaries of recent developments. A patent-analysis agent returns structured lists of technology areas. The synthesis agent combines these results into executive briefings. Currently, it converts everything into bullet points, causing financial comparisons to lose tabular clarity and news summaries to lose their narrative flow. What change would most improve briefing quality?

- ✅ **A.** Update the synthesis agent to render each content type appropriately—financial data as tables, news as prose, and technology areas as structured lists.
- **B.** Standardize all subagent outputs as JSON containing fields for claim, evidence, source, and confidence.
- **C.** Add a format-conversion layer that transforms every subagent result into a common intermediate representation before synthesis.
- **D.** Standardize all subagent outputs as prose summaries with inline citations.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Update the synthesis agent to render each content type appropriately—financial data as tables, news as prose, and technology areas as structured lists.

Số liệu tài chính cần đối chiếu theo cột, tin tức cần mạch văn, còn vùng công nghệ hợp danh sách. Cho synthesis giữ cách trình bày phù hợp từng loại nội dung bảo toàn khả năng đọc thay vì ép mọi thứ thành bullet points.

#### Vì sao các phương án khác không phù hợp?

- **Standardize all subagent outputs as prose summaries with inline citations.**: Chuyển tất cả sang văn xuôi làm so sánh số liệu kém rõ.
- **Standardize all subagent outputs as JSON containing fields for claim, evidence, source, and confidence.**: JSON thống nhất giúp truyền dữ liệu nhưng không tự chọn cách hiển thị phù hợp.
- **Add a format-conversion layer that transforms every subagent result into a common intermediate representation before synthesis.**: Dạng trung gian chung thêm tầng mà chưa giải quyết hành vi render của synthesis.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**content type appropriately, Standardize all subagent, JSON, common intermediate representation[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q45 · single choice · — not answered

A utility company customer needs a multi-step billing correction involving a meter re-read, a prorated credit, and a plan adjustment. Every step is explicitly detailed in the documented billing policy, and the agent has tools to execute each step. Should the agent escalate this case simply because it involves several steps?

- **A.** Yes, several dependent steps raise the risk of error, so a supervisor should review the case before the agent acts
- **B.** No, but the prorated credit changes the customer's balance, so a human should handle that step and the agent the rest
- **C.** Yes, the re-read result can change the credit amount, so a human should sign off before the agent applies it
- ✅ **D.** No, step count is not a trigger by itself, so the agent should resolve it directly when the policy covers each step

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** No, step count is not a trigger by itself, so the agent should resolve it directly when the policy covers each step

Nội dung được khóa nguồn chọn: No, step count is not a trigger by itself, so the agent should resolve it directly when the policy covers each step. Every step covered by policy (mọi bước có chính sách) và đủ tool nghĩa là số bước chưa tạo khoảng trống quyền hoặc năng lực. Agent nên theo quy trình có kiểm tra dữ liệu phụ thuộc; nhiều bước không tự là lý do chuyển người trong giả định này.

#### Vì sao các phương án khác không phù hợp?

- **Yes, several dependent steps raise the risk of error, so a supervisor should review the case before the agent acts**: Yes, several dependent steps raise the risk of error, so a supervisor should review the case before the agent acts — Nhiều bước có thể tăng nhu cầu kiểm tra nhưng đề không đặt quy tắc supervisor phải duyệt theo số bước.
- **Yes, the re-read result can change the credit amount, so a human should sign off before the agent applies it**: Yes, the re-read result can change the credit amount, so a human should sign off before the agent applies it — Kết quả meter re-read ảnh hưởng credit là quan hệ dữ liệu đã được quy trình bao phủ, không tự tạo yêu cầu ký duyệt.
- **No, but the prorated credit changes the customer's balance, so a human should handle that step and the agent the rest**: No, but the prorated credit changes the customer's balance, so a human should handle that step and the agent the rest — Chia bước tiền cho người chỉ vì thay đổi balance thêm giới hạn quyền không có trong đề.

**Tham khảo:**

- [Customer support agent](https://platform.claude.com/docs/en/about-claude/use-case-guides/customer-support-chat)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**No, step count, several dependent steps, sign off before, prorated credit[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q46 · single choice · — not answered

After 30+ turns, your conversational assistant shows noticeably slower responses and occasionally produces less coherent outputs. Investigation reveals: (1) average conversations reach 50,000 tokens by turn 35, (2) production logs show 94% of user messages only reference the previous 3-5 exchanges, (3) the 6% of queries referencing earlier context typically ask about information the user could easily re-state. Your goal is to improve response speed and quality while maintaining good user experience. What's the most effective approach?

- **A.** Build a retrieval system that stores all conversation turns and uses semantic search to pull in relevant historical context only when the current query appears to reference past information.
- **B.** Implement a summarization layer that progressively compresses older conversation turns into a running summary while keeping the most recent 5-6 turns verbatim, maintaining full historical context in condensed form.
- **C.** Enable prompt caching and continue sending the complete conversation history, using cached prefixes to reduce per-request costs while preserving all context.
- ✅ **D.** Implement a sliding window keeping only the system prompt and last 8-10 turns. When users reference earlier context, acknowledge the limitation and ask them to re-state the relevant information.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Implement a sliding window keeping only the system prompt and last 8-10 turns. When users reference earlier context, acknowledge the limitation and ask them to re-state the relevant information.

94% tin nhắn chỉ cần vài lượt gần nhất và phần còn lại có thể hỏi lại, nên cửa sổ trượt là lựa chọn cân xứng với dữ liệu sử dụng. Giữ system prompt và 8–10 lượt giảm tải ngữ cảnh; khi thiếu dữ kiện cũ phải nói rõ và hỏi lại thay vì bịa.

#### Vì sao các phương án khác không phù hợp?

- **Enable prompt caching and continue sending the complete conversation history, using cached prefixes to reduce per-request costs while preserving all context.**: Cache giảm chi phí prefix nhưng vẫn gửi lịch sử dài mà đề nêu làm giảm chất lượng.
- **Build a retrieval system that stores all conversation turns and uses semantic search to pull in relevant historical context only when the current query appears to reference past information.**: Retrieval thêm hạ tầng cho 6% trường hợp có thể hỏi lại dễ dàng.
- **Implement a summarization layer that progressively compresses older conversation turns into a running summary while keeping the most recent 5-6 turns verbatim, maintaining full historical context in condensed form.**: Tóm tắt liên tục có thể hữu ích nhưng tốn thêm xử lý cho lịch sử hiếm được dùng.

**Tham khảo:**

- [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**earlier context, complete conversation history, relevant historical context, progressively compresses older[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q47 · single choice · — not answered

After a 40-minute session helping plan a dinner party, the conversation has grown to 78,000 tokens. The history includes: (1) the user mentioning a guest has a severe shellfish allergy, (2) measurements for scaling recipes to 8 servings, (3) the user's clarification that "room temperature butter" means 68°F in their kitchen, and (4) general back-and-forth about meal timing and presentation. You need to implement context management before the window limit is reached. What approach best balances information preservation with token reduction?

- **A.** Implement a sliding window retaining only the most recent 20,000 tokens relying on users to re-state important information when relevant.
- **B.** Summarize the entire conversation history into a concise summary capturing main topics discussed, then append new messages going forward.
- ✅ **C.** Extract critical structured data (allergies, serving counts, user-defined terms) into a compact reference section, summarize general discussion, and retain recent exchanges verbatim.
- **D.** Store the full conversation externally and use semantic search to retrieve relevant portions for each turn, loading only matching segments into context.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Extract critical structured data (allergies, serving counts, user-defined terms) into a compact reference section, summarize general discussion, and retain recent exchanges verbatim.

Đưa ràng buộc bền như dị ứng hải sản, tám khẩu phần và định nghĩa 68°F vào ghi chú cấu trúc; tóm tắt trao đổi chung và giữ lượt gần đây. Chi tiết thiết yếu nhờ đó không mất khi nén.

#### Vì sao các phương án khác không phù hợp?

- **Summarize the entire conversation history into a concise summary capturing main topics discussed, then append new messages going forward.**: Một bản tóm tắt chung có thể bỏ dị ứng nặng hoặc thuật ngữ nấu ăn người dùng định nghĩa riêng.
- **Implement a sliding window retaining only the most recent 20,000 tokens relying on users to re-state important information when relevant.**: Cửa sổ chỉ gần đây có thể bỏ ràng buộc an toàn và không nên trông vào người dùng nhắc lại.
- **Store the full conversation externally and use semantic search to retrieve relevant portions for each turn, loading only matching segments into context.**: Truy xuất chỉ theo tương đồng có thể không lấy dị ứng khi hỏi khẩu phần hoặc công thức tưởng không liên quan.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Extract critical structured data, conversation, re-state important information[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q48 · single choice · — not answered

After adding an MCP server with specialized code refactoring tools (extract_function, rename_variable, inline_function), you notice the agent still uses basic text manipulation via Write and Bash sed commands for refactoring tasks. The MCP server is connected and working. Examining the configuration, you find each MCP tool has a minimal description like "extract_function: extracts a function from code." 

What's the most effective way to improve adoption of the MCP refactoring tools?

- ✅ **A.** Enhance the MCP tool descriptions to explain when each tool is preferable to text manipulation and clarify expected inputs and outputs.
- **B.** Accept this as expected behavior since simpler tools like sed are more predictable than specialized refactoring tools.
- **C.** Implement a request classifier that detects refactoring intent and automatically routes those requests to the MCP server before the agent processes them.
- **D.** Remove the Write tool from the agent's configuration for refactoring sessions so it must use the MCP tools for code modifications.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Enhance the MCP tool descriptions to explain when each tool is preferable to text manipulation and clarify expected inputs and outputs.

Mô tả rõ khi dùng extract_function, đầu vào và đầu ra giúp agent phân biệt thao tác cấu trúc với thay thế văn bản thô.

#### Vì sao các phương án khác không phù hợp?

- **Implement a request classifier that detects refactoring intent and automatically routes those requests to the MCP server before the agent processes them.**: Bộ phân loại mới không sửa nguyên nhân mô tả tool nghèo nàn.
- **Remove the Write tool from the agent's configuration for refactoring sessions so it must use the MCP tools for code modifications.**: Gỡ Write hạn chế tác vụ hợp lệ ngoài refactoring.
- **Accept this as expected behavior since simpler tools like sed are more predictable than specialized refactoring tools.**: sed không mặc nhiên hiểu cú pháp và bảo toàn cấu trúc tốt hơn.

**Tham khảo:**

- [Claude — Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**MCP, specialized refactoring tools[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q49 · single choice · — not answered

After deploying an updated system prompt that improves response quality, users with multi-session conversations spanning several weeks report that the assistant now contradicts its earlier statements and has a noticeably different communication style. New users don't experience these issues. What's the best approach to resolve this?

- **A.** Add a transition message when sessions resume explaining that the assistant has been updated and behavior may differ.
- ✅ **B.** Version system prompts and associate each conversation with the prompt version under which it started, applying updates only to new conversations.
- **C.** Regenerate summaries of existing conversations using the new prompt and replace the stored histories to align past context with current behavior.
- **D.** Add instructions to the new system prompt directing the assistant to maintain consistency with any prior statements in the conversation history.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Version system prompts and associate each conversation with the prompt version under which it started, applying updates only to new conversations.

Đánh phiên bản prompt và gắn hội thoại đang có với phiên bản ban đầu; áp bản mới cho hội thoại mới. Cách này tránh đổi hướng dẫn đột ngột mâu thuẫn ngữ cảnh nhiều tuần.

#### Vì sao các phương án khác không phù hợp?

- **Regenerate summaries of existing conversations using the new prompt and replace the stored histories to align past context with current behavior.**: Sinh lại lịch sử có thể đổi ý nghĩa cũ hoặc mất cam kết thay vì giữ điều user đã thấy.
- **Add a transition message when sessions resume explaining that the assistant has been updated and behavior may differ.**: Thông báo chuyển tiếp giải thích thay đổi nhưng không ngăn bất nhất hành vi bên dưới.
- **Add instructions to the new system prompt directing the assistant to maintain consistency with any prior statements in the conversation history.**: Lệnh giữ nhất quán không giải quyết xung đột thực giữa chính sách cũ và mới.

**Tham khảo:**

- [Create a Message](https://platform.claude.com/docs/en/api/messages/create)
- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**associate each conversation, existing conversations, sessions resume explaining, system prompt[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q50 · single choice · — not answered

After deploying automated code review, developers report that approximately 35% of flagged findings are false positives falling into consistent patterns: style suggestion contradicting team conventions, security warnings for patterns safe in your deployment context, and performance suggestions that would degrade your specific use ca. You want to reduce false positives while maintaining the ability to catch genuine issues. Which approach best enables the model to generalize its judgment to novel co patterns it hasn't seen before?

- **A.** Create a comprehensive written specification of all patterns that should not be flagged, then include this full documentation in the system prompt.
- **B.** Add instructions to your system prompt to "be conservative," "only flag definite issues," and "consider that some patterns may be intentional."
- ✅ **C.** Include few-shot examples in your prompt showing annotated code snippets that distinguish acceptable patterns from genuine issues in each category.
- **D.** Implement post-processing that uses keyword matching to filter out findings containing terms like "convention," "context-dependent," or "trade-off."

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Include few-shot examples in your prompt showing annotated code snippets that distinguish acceptable patterns from genuine issues in each category.

Dấu hiệu là false positives theo quy ước dự án. Ví dụ có chú thích phân biệt mẫu chấp nhận được và lỗi thật cho thấy ranh giới quyết định, giúp áp dụng sang mã mới thay vì chỉ học danh sách cấm.

#### Vì sao các phương án khác không phù hợp?

- **Implement post-processing that uses keyword matching to filter out findings containing terms like "convention," "context-dependent," or "trade-off."**: Lọc bằng từ khóa có thể xóa cả cảnh báo đúng dùng cùng từ.
- **Add instructions to your system prompt to "be conservative," "only flag definite issues," and "consider that some patterns may be intentional."**: “Be conservative” không chỉ ra mẫu nào an toàn trong triển khai này.
- **Create a comprehensive written specification of all patterns that should not be flagged, then include this full documentation in the system prompt.**: Liệt kê mọi mẫu dài và vẫn khó bao quát trường hợp mới.

**Cần xem lại:** Đề có từ bị cắt nhưng tình huống và lựa chọn vẫn đủ xác định ý định.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**prompt showing annotated code, false positives, Implement post-processing, flag definite issues, comprehensive written specification[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q51 · single choice · — not answered

After deploying the automated review, you notice high precision but low recall - real bugs are slipping through undetected. Investigation reveals your review prompt instructs Claude to "only report high-confidence issues you are certain about" and "err on the side of not commenting." Developers appreciate the low noise, but a race condition that caused a production outage was visible in a reviewed PR and went unreported. You need to substantially improve bug detection while keeping false positive rates manageable for your team. What is the most effective approach?

- **A.** Expand the context window by including related test files, recent git history, and the module's dependency graph alongside the diff, giving Claude richer signals to assess issue severity.
- **B.** Add detailed few-shot examples demonstrating bug categories Claude should flag - race conditions, null dereferences, error handling gaps - while keeping confidence filtering instruction to maintain current precision levels.
- ✅ **C.** Split the review into a finding stage where Claude's goal is coverage—flagging every potential issue with confidence and severity metadata—and a separate filtering stage that applies team-specific thresholds to those findings.
- **D.** Remove the conservative filtering instructions and prompt Claude to report all potential issues, then apply a programmatic filter to deduplicate and suppress categories that historically generate false positives.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Split the review into a finding stage where Claude's goal is coverage—flagging every potential issue with confidence and severity metadata—and a separate filtering stage that applies team-specific thresholds to those findings.

Cụm “only high-confidence” đang chặn phát hiện trước khi nhóm có cơ hội đánh giá. Tách bước tìm lỗi ưu tiên độ bao phủ với metadata khỏi bước lọc theo ngưỡng giúp tăng recall mà vẫn kiểm soát lượng cảnh báo hiển thị.

#### Vì sao các phương án khác không phù hợp?

- **Expand the context window by including related test files, recent git history, and the module's dependency graph alongside the diff, giving Claude richer signals to assess issue severity.**: Thêm ngữ cảnh không gỡ chỉ dẫn đang yêu cầu giấu lỗi chưa chắc chắn.
- **Remove the conservative filtering instructions and prompt Claude to report all potential issues, then apply a programmatic filter to deduplicate and suppress categories that historically generate false positives.**: Lọc bằng chương trình có ích nhưng không quy định rõ confidence và severity để hiệu chỉnh.
- **Add detailed few-shot examples demonstrating bug categories Claude should flag - race conditions, null dereferences, error handling gaps - while keeping confidence filtering instruction to maintain current precision levels.**: Giữ bộ lọc bảo thủ vẫn có thể loại race condition dù đã có ví dụ.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Split the review into a finding stage where Claude's goal, high-confidence, dependency graph alongside, conservative filtering instructions, confidence filtering instruction[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q52 · single choice · — not answered

After expanding the agent's MCP tools with delivery-specific capabilities (check_delivery_status, contact_driver, issue_credit, apply_promo_code, update_delivery_address, reschedule_delivery), the total tool count has grown from 4 to 10. 

Your evaluation suite shows tool selection accuracy has dropped to 71%. 

Log analysis reveals the majority of errors involve the agent selecting between semantically overlapping tools- calling issue_credit when process_refund is correct, and calling check_delivery_status when lookup_order already returns the needed data. 

Which approach structurally eliminates the semantic overlaps that are being logged as the error source?

- ✅ **A.** Consolidate semantically overlapping tools-merge issue_credit and process_refund into a single resolve_compensation tool with an optional include_tracking flag.
- **B.** Add few-shot examples to the system prompt demonstrating correct selection for each ambiguous tool pair, such as showing when issue_credit or process_refund is appropriate.
- **C.** Enable the tool search tool with defer_loading on the six new tools, keeping the original four always loaded, so the agent dynamically calls it when needed.
- **D.** Split the tools across two sub-agents - a "financial resolution" agent with process_refund, issue_credit, and apply_promo_code, and a "delivery" agent with the remaining delivery tools - with a coordinator routing between them.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Consolidate semantically overlapping tools-merge issue_credit and process_refund into a single resolve_compensation tool with an optional include_tracking flag.

Hợp nhất thao tác bồi hoàn loại nhu cầu mô hình chọn giữa issue_credit và process_refund, chuyển phân biệt đó vào triển khai công cụ xác định. Tuy nhiên thêm include_tracking vào công cụ bồi hoàn không hợp nhất rõ lookup_order với check_delivery_status, nên lựa chọn chưa loại bỏ về cấu trúc mọi chồng chéo đã nêu.

#### Vì sao các phương án khác không phù hợp?

- **Split the tools across two sub-agents - a "financial resolution" agent with process_refund, issue_credit, and apply_promo_code, and a "delivery" agent with the remaining delivery tools - with a coordinator routing between them.**: Agent con phân chia lại công cụ, nhưng agent tài chính vẫn phải chọn giữa các công cụ bồi hoàn chồng chéo.
- **Add few-shot examples to the system prompt demonstrating correct selection for each ambiguous tool pair, such as showing when issue_credit or process_refund is appropriate.**: Ví dụ có thể cải thiện xác suất chọn đúng trong khi vẫn giữ các giao diện xung đột về cấu trúc.
- **Enable the tool search tool with defer_loading on the six new tools, keeping the original four always loaded, so the agent dynamically calls it when needed.**: Nạp trì hoãn giảm định nghĩa công cụ đang hiển thị, nhưng tìm thấy công cụ không hợp nhất hay loại chồng chéo ngữ nghĩa.

**Ghi chú review:** Đáp án chỉ hợp nhất rõ cặp tài chính; cần làm rõ cả việc hợp nhất cặp tra trạng thái đơn hàng.

**Tham khảo:**

- [Tool design](%5C%22https%3A//www.anthropic.com/research/writing-tools-for-agents%5C%22)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Consolidate semantically overlapping, coordinator routing between, system prompt demonstrating, agent dynamically calls[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q53 · single choice · — not answered

After expanding the agent's MCP tools with delivery-specific capabilities (check_delivery_status, contact_driver, issue_credit, apply_promo_code, update_delivery_address, reschedule_delivery), the total tool count has grown from 4 to 10. Your evaluation suite shows tool selection accuracy has dropped to 71%. Log analysis reveals the majority of errors involve the agent selecting between semantically overlapping tools-calling issue_credit when process_refund is correct, and calling check_delivery_status when lookup_order already returns the needed data. Which approach structurally eliminates the semantic overlaps that are being logged as the error source?

- ✅ **A.** Consolidate semantically overlapping tools-merge issue_credit and process_refund into a single resolve_compensation tool with an optional include_tracking flag.
- **B.** Split the tools across two sub-agents - a "financial resolution" agent with process_refund, issue_credit, and apply_promo_code, and a "delivery" agent with the remaining delivery tools - with a coordinator routing between them.
- **C.** Enable the tool search tool with defer_loading on the six new tools, keeping the original four always loaded, so the agent dynamically calls it when needed.
- **D.** Add few-shot examples to the system prompt demonstrating correct selection for each ambiguous tool pair, such as showing when issue_credit or process_refund is appropriate.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Consolidate semantically overlapping tools-merge issue_credit and process_refund into a single resolve_compensation tool with an optional include_tracking flag.

Khóa nguồn chọn hợp nhất các công cụ chồng nghĩa: một điểm vào cho quyết định bồi thường giảm nhầm issue_credit với process_refund. Tuy nhiên lựa chọn gắn include_tracking vào bồi thường không thể hiện việc hợp nhất tra cứu giao hàng, nên chưa giải quyết đầy đủ hai cặp chồng lấn được nêu.

#### Vì sao các phương án khác không phù hợp?

- **Split the tools across two sub-agents - a "financial resolution" agent with process_refund, issue_credit, and apply_promo_code, and a "delivery" agent with the remaining delivery tools - with a coordinator routing between them.**: Chia agent vẫn giữ hai công cụ bồi thường chồng nghĩa trong cùng nhóm.
- **Add few-shot examples to the system prompt demonstrating correct selection for each ambiguous tool pair, such as showing when issue_credit or process_refund is appropriate.**: Ví dụ hướng dẫn chọn nhưng không loại bỏ giao diện trùng nghĩa.
- **Enable the tool search tool with defer_loading on the six new tools, keeping the original four always loaded, so the agent dynamically calls it when needed.**: Tìm công cụ trì hoãn tải schema, không xóa chồng nghĩa.

**Cần xem lại:** Lựa chọn khóa nguồn thiếu thao tác gộp check_delivery_status vào lookup_order; include_tracking có vẻ đặt sai công cụ.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**semantically overlapping, coordinator routing between, system prompt demonstrating, agent dynamically calls[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q54 · single choice · — not answered

After Implementing tool use with strict schema definitions, JSON syntax errors are eliminated, but 5% of extractions still have valid JSON with empty arrays or null values for required fields like citations and methodology. Spot-checking reveals that source documents contain this information, but in varied formats—Inline citations vs. bibliographies, methodology sections vs. details embedded in Introductions. What's the most effective way to address these failures?

- **A.** Modify your schema to make citations and methodology optional, and flag Incomplete records for manual review rather than falling validation.
- ✅ **B.** Add few-shot examples demonstrating extractions from documents with varied structures—showing how to identify citations in different formats and locate methodology details across section types.
- **C.** Build a regex-based post-processing layer that scans source documents for citation patterns and methodology keywords, populating empty fields when the model falls to extract.
- **D.** Implement retry logic that re-sends requests when validation detects empty required fields.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add few-shot examples demonstrating extractions from documents with varied structures—showing how to identify citations in different formats and locate methodology details across section types.

Dùng ví dụ few-shot từ nhiều cách trình bày trích dẫn và phương pháp. Thông tin có sẵn nhưng model chưa nhận ra cách thể hiện; ví dụ chỉ rõ cách ánh xạ bằng chứng sang trường.

#### Vì sao các phương án khác không phù hợp?

- **Modify your schema to make citations and methodology optional, and flag Incomplete records for manual review rather than falling validation.**: Cho bằng chứng bắt buộc thành tùy chọn che lỗi bỏ sót thay vì cải thiện trích xuất từ nguồn có sẵn.
- **Build a regex-based post-processing layer that scans source documents for citation patterns and methodology keywords, populating empty fields when the model falls to extract.**: Regex hỗ trợ định dạng hẹp nhưng dễ vỡ với các cấu trúc đa dạng trong đề.
- **Implement retry logic that re-sends requests when validation detects empty required fields.**: Retry không đổi không dạy model vị trí trích dẫn hoặc phương pháp trong bố cục lạ.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**examples demonstrating extractions, flag Incomplete records, source documents, validation detects empty[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q55 · single choice · — not answered

After investigating a billing dispute over 25+ turns, you've identified that duplicate charges occurred due to a payment gateway timeout triggering retry logic. The required refund ($847) exceeds your $500 authorization limit You need to call escalate_to_human, and the human agent won't have access to your conversation transcript. What context should you pass to enable effective resolution?

- **A.** The complete conversation transcript with all tool results.
- **B.** The customer's original complaint verbatim plus the tool result excerpts showing duplicate transactions.
- ✅ **C.** A structured summary: customer ID, root cause, refund amount, and recommended action.
- **D.** Your diagnosis and the refund amount only.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** A structured summary: customer ID, root cause, refund amount, and recommended action.

Người nhận không xem được transcript và refund vượt quyền nên handoff cần đủ danh tính, chẩn đoán gateway retry, số tiền $847 và hành động đề nghị. Tóm tắt cấu trúc làm bằng chứng có thể hành động mà không buộc người nhận đọc 25 lượt.

#### Vì sao các phương án khác không phù hợp?

- **Your diagnosis and the refund amount only.**: Thiếu customer ID và hành động đề nghị khiến người nhận khó tiếp tục chính xác.
- **The customer's original complaint verbatim plus the tool result excerpts showing duplicate transactions.**: Complaint và trích tool chưa tổng hợp nguyên nhân và quyết định cần người có quyền.
- **The complete conversation transcript with all tool results.**: Transcript đầy đủ tốn công đọc và vẫn buộc người nhận tự rút kết luận.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**ID, refund amount, showing duplicate transactions, conversation transcript[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q56 · single choice · — not answered

After investigating a billing dispute over 25+ turns, you've identified that duplicate charges occurred due to a payment gateway timeout triggering retry logic. The required refund ($847) exceeds your $500 authorization limit. You need to call escalate_to_human, and the human agent won't have access to your conversation transcript. 

What context should you pass to enable effective resolution?

- **A.** The complete conversation transcript with all tool results.
- **B.** Your diagnosis and the refund amount only.
- ✅ **C.** A structured summary: customer ID, root cause, refund amount, and recommended action.
- **D.** The customer's original complaint verbatim plus the tool result excerpts showing duplicate transactions.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** A structured summary: customer ID, root cause, refund amount, and recommended action.

Handoff có cấu trúc gồm customer ID, nguyên nhân timeout-retry, 847 USD và hành động đề nghị đủ để người có quyền xử lý không cần đọc 25 lượt.

#### Vì sao các phương án khác không phù hợp?

- **The complete conversation transcript with all tool results.**: Toàn transcript quá dài và gây nhiễu thông tin hành động.
- **Your diagnosis and the refund amount only.**: Chỉ chẩn đoán và tiền thiếu định danh hồ sơ.
- **The customer's original complaint verbatim plus the tool result excerpts showing duplicate transactions.**: Khiếu nại và log thô chưa tổng hợp nguyên nhân và bước đề nghị.

**Tham khảo:**

- [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**ID, refund amount, conversation transcript, showing duplicate transactions[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q57 · single choice · — not answered

After the web search agent and document analysis agent complete their tasks, the coordinator invokes the synthesis agent. However, the synthesis agent responds that it cannot complete the task because no research findings were provided. What is the most likely cause of this issue?

- ✅ **A.** The coordinator did not include the outputs from the previous agents in the synthesis agent's prompt.
- **B.** The subagents need to share a single API connection to enable automatic context sharing between invocations.
- **C.** The synthesis agent needs tools that can fetch results directly from the other agents' conversation histories.
- **D.** The synthesis agent's context window is not large enough to hold the combined outputs from both previous agents.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The coordinator did not include the outputs from the previous agents in the synthesis agent's prompt.

Đầu vào bị thiếu là kết quả của các agent trước: phiên tổng hợp riêng không thể dùng nghiên cứu chưa được đưa vào prompt hoặc tài nguyên đọc được. Phải chuyển kết quả khi gọi agent tổng hợp.

#### Vì sao các phương án khác không phù hợp?

- **The synthesis agent needs tools that can fetch results directly from the other agents' conversation histories.**: Công cụ đọc lịch sử riêng không cần thiết nếu coordinator chuyển đủ kết quả.
- **The synthesis agent's context window is not large enough to hold the combined outputs from both previous agents.**: Cửa sổ nhỏ có thể cắt dữ liệu đã gửi; không giải thích việc chưa hề gửi kết quả.
- **The subagents need to share a single API connection to enable automatic context sharing between invocations.**: Dùng chung kết nối API không hợp nhất ngữ cảnh hội thoại riêng của các agent.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**synthesis agent, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q58 · single choice · — not answered

After the web search agent finds 25 sources (120K tokens of raw content), the document analysis agent extracts key insights (15K tokens), and the synthesis agent produces a coherent narrative draft (3K tokens), the coordinator must pass context to the report generation agent for the final output with proper source citations. What context- passing strategy provides the best balance of completeness and efficiency?

- **A.** Pass only the synthesis draft and have a separate post-processing pipeline match claims to sources and insert citations after the report is generated.
- ✅ **B.** Pass the synthesis draft along with a structured source index that maps key claims to their source URLs and ant Irant excerpts.
- **C.** Pass the full accumulated context from all prior agents.
- **D.** Pass a condensed summary of all prior stages that preserves the main findings and attributes them to sources by name only.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Pass the synthesis draft along with a structured source index that maps key claims to their source URLs and ant Irant excerpts.

Chuyển bản tổng hợp kèm chỉ mục nối nhận định với nguồn và đoạn trích liên quan. Bản nháp giữ mạch trình bày, chỉ mục giữ bằng chứng kiểm tra được mà không gửi lại 120 K token dữ liệu thô.

#### Vì sao các phương án khác không phù hợp?

- **Pass only the synthesis draft and have a separate post-processing pipeline match claims to sources and insert citations after the report is generated.**: Hậu xử lý không thể khôi phục đáng tin cậy liên hệ bằng chứng đã bị bỏ khi bàn giao.
- **Pass the full accumulated context from all prior agents.**: Toàn bộ ngữ cảnh tích lũy tăng token và chi tiết gây nhiễu ngoài nhu cầu viết báo cáo cuối.
- **Pass a condensed summary of all prior stages that preserves the main findings and attributes them to sources by name only.**: Tên nguồn đơn thuần thiếu URL và đoạn hỗ trợ cần để quy chiếu chính xác từng nhận định.

**Cần xem lại:** Lựa chọn được khóa có chữ hỏng (“ant Irant excerpts”); cần xác nhận ý nghĩa đoạn trích trong chỉ mục bằng chứng từ nguồn.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**synthesis, URLs, full accumulated context, condensed summary[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q59 · single choice · — not answered

After the web search and document analysis subagents complete their tasks, the coordinator needs to spawn the synthesis subagent to synthesize the findings. What is the correct approach for providing the synthesis subagent with the information it needs?

- **A.** Spawn the subagent with only a brief task description, relying on automatic context inheritance from the coordinator
- ✅ **B.** Pass reference Identifiers and configure the subagent with read access to a shared memory store where other subagents deposited their results
- **C.** Include the complete findings from both subagents directly in the synthesis subagent's prompt
- **D.** Provide the subagent with tool definitions that allow it to request outputs from other subagents via callbacks

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Pass reference Identifiers and configure the subagent with read access to a shared memory store where other subagents deposited their results

Khóa nguồn chọn mã tham chiếu kèm quyền đọc kho dùng chung. Agent tổng hợp có đường truy xuất rõ ràng thay vì giả định lịch sử tự chia sẻ. Chuyển kết quả trực tiếp trong prompt cũng hợp lệ; đề chưa chứng minh kho chung là cách đúng duy nhất.

#### Vì sao các phương án khác không phù hợp?

- **Provide the subagent with tool definitions that allow it to request outputs from other subagents via callbacks**: Callback có thể cấp dữ liệu nhưng thêm liên kết giữa các agent thay vì bàn giao do coordinator quản lý.
- **Include the complete findings from both subagents directly in the synthesis subagent's prompt**: Đưa đầy đủ kết quả vào prompt là cách chuyển ngữ cảnh hợp lệ, không tự nhiên trở thành sai.
- **Spawn the subagent with only a brief task description, relying on automatic context inheritance from the coordinator**: Mô tả việc ngắn không thể dựa vào kế thừa tự động trong ngữ cảnh subagent riêng mới.

**Cần xem lại:** Khóa chưa được hỗ trợ duy nhất: chuyển kết quả trực tiếp cũng hợp lệ nếu không có ràng buộc dung lượng hoặc lưu trữ.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Pass reference Identifiers, subagents via callbacks, synthesis subagent, automatic context inheritance[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q60 · single choice · — not answered

After three months of weekly sessions, your conversation history has grown to 85,000 tokens. When users ask "What did we conclude about the theme of isolation?", the assistant provides generic literary analysis rather than referencing the group's specific insights from earlier sessions. Discussions often build on previous meetings' conclusions, so maintaining narrative context is important. What's the most effective approach?

- **A.** Add structured XML tags to mark significant discussion conclusions throughout the conversation history.
- **B.** Implement rolling window truncation to keep only the most recent 25,000 tokens.
- **C.** Use semantic embedding to index the full conversation history and retrieve only relevant past exchanges for each user query, replacing the linear conversation format with retrieved segments.
- ✅ **D.** Implement progressive summarization where older conversation blocks are replaced with concise summaries that explicitly extract key conclusions, decisions, and recurring themes, keeping recent exchanges verbatim.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Implement progressive summarization where older conversation blocks are replaced with concise summaries that explicitly extract key conclusions, decisions, and recurring themes, keeping recent exchanges verbatim.

Tóm tắt dần phiên cũ, lưu rõ kết luận, quyết định, chủ đề lặp và giữ nguyên lượt gần đây. Nhờ đó lịch sử diễn giải riêng của nhóm đọc vẫn có trong ngữ cảnh giới hạn.

#### Vì sao các phương án khác không phù hợp?

- **Add structured XML tags to mark significant discussion conclusions throughout the conversation history.**: Thẻ XML tổ chức tốt hơn nhưng vẫn giữ toàn bộ 85.000 token và phần gây nhiễu.
- **Use semantic embedding to index the full conversation history and retrieve only relevant past exchanges for each user query, replacing the linear conversation format with retrieved segments.**: Truy xuất giúp nhớ có mục tiêu nhưng thay toàn bộ mạch hội thoại có thể bỏ quan hệ giữa các buổi.
- **Implement rolling window truncation to keep only the most recent 25,000 tokens.**: Cửa sổ chỉ gần đây bỏ đúng những kết luận cũ nhóm muốn nhắc lại.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Implement progressive summarization, XML, conversation history, rolling window truncation[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q61 · single choice · — not answered

After your daily batch of 10,000 documents completes, 300 documents (3%) failed with "context_length_exceeded" errors. The results file identifies each failure by custom_id. What's the most cost- effective approach to process these failures?

- **A.** Resubmit the entire 10,000 document batch using a model tier with a larger context window
- **B.** Reprocess the entire batch with prompt caching enabled to reduce the cost of retrying requests with identical system prompts
- **C.** Increase the max_tokens parameter for the 300 failed documents and resubmit them in a new batch
- ✅ **D.** Resubmit only the 300 failed documents after chunking them into smaller pieces, then combine the partial extractions

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Resubmit only the 300 failed documents after chunking them into smaller pieces, then combine the partial extractions

Dùng custom_id tách ba trăm đầu vào lỗi, chia nhỏ từng tài liệu quá dài rồi chỉ gửi lại các yêu cầu đó và đối soát kết quả từng phần. Không cần trả phí lại phần đã thành công.

#### Vì sao các phương án khác không phù hợp?

- **Reprocess the entire batch with prompt caching enabled to reduce the cost of retrying requests with identical system prompts**: Prompt caching không làm ngắn tài liệu đủ để hết tràn và chạy lại phần thành công là việc thừa.
- **Increase the max_tokens parameter for the 300 failed documents and resubmit them in a new batch**: Tăng max_tokens đầu ra không mở rộng cửa sổ đầu vào và có thể còn bớt chỗ cho đầu vào.
- **Resubmit the entire 10,000 document batch using a model tier with a larger context window**: Model cửa sổ lớn có thể xử lý phần lỗi nhưng chạy lại cả mười nghìn tài liệu lãng phí phần đã xong.

**Tham khảo:**

- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**documents, identical system prompts, larger context window[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q62 · single choice · — not answered

agent has identified that caching logic spans 15 files including decorators, middleware, and service classes (~8,000 lines total). What's next step for building understanding while managing context constraints?

- **A.** Use Grep to search for "invalidate" and "expire" patterns across all files, then Read only those specific line ranges with minimal surrounding context.
- ✅ **B.** Analyze imports and class hierarchies to identify the base cache class, Read that file to understand the interface, then trace specific invalidation implementations.
- **C.** Use the Read tool to sequentially load all 15 files, building complete understanding across the full caching implementation.
- **D.** Use Glob to find files matching common caching patterns (cache.py, caching/), prioritize the largest files by reading them first, then check smaller files for gaps.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Analyze imports and class hierarchies to identify the base cache class, Read that file to understand the interface, then trace specific invalidation implementations.

Bắt đầu từ giao diện cache gốc rồi lần import, phân cấp lớp và triển khai vô hiệu hóa cụ thể. Cách này tạo bản đồ kiến trúc trước khi dùng ngữ cảnh cho tám nghìn dòng.

#### Vì sao các phương án khác không phù hợp?

- **Use Glob to find files matching common caching patterns (cache.py, caching/), prioritize the largest files by reading them first, then check smaller files for gaps.**: Kích thước tệp không xác định điểm vào kiến trúc hoặc hợp đồng cache liên quan.
- **Use the Read tool to sequentially load all 15 files, building complete understanding across the full caching implementation.**: Nạp tuần tự mọi tệp tốn ngữ cảnh trước khi biết trừu tượng nào quan trọng.
- **Use Grep to search for "invalidate" and "expire" patterns across all files, then Read only those specific line ranges with minimal surrounding context.**: Chỉ đoạn invalidate/expire có thể bỏ decorator và giao diện chung giải thích hành vi.

**Cần xem lại:** Phần đầu tình huống bị thiếu; giữ cách hiểu đi từ giao diện nhưng cần khôi phục yêu cầu gốc trước xuất bản.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**specific invalidation implementations, Use Glob, understanding, Use Grep[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q63 · single choice · — not answered

An agent executing a workflow at quicktechie.com needs to inspect the contents of a config. json file to understand current project settings. Which approach represents an architectural anti-pattern?

- **A.** Passing the file path directly to an approved MCP resource for validation.
- **B.** Using the Glob tool to verify the file's path exists before attempting to read it.
- ✅ **C.** Invoking config.json") to output the file to the terminal.
- **D.** Using the Read tool to parse the JSON contents directly into context.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Invoking config.json") to output the file to the terminal.

Nguồn muốn phê phán dùng shell chỉ để đổ config vào terminal khi có công cụ Read chuyên dụng. Nhưng lựa chọn được khóa chỉ còn “Invoking config.json…)” nên không thấy lệnh shell thực tế; có thể giải thích ý định, chưa thể xác nhận nguyên văn lựa chọn.

#### Vì sao các phương án khác không phù hợp?

- **Using the Read tool to parse the JSON contents directly into context.**: Read là công cụ trực tiếp cho nội dung file, không phải anti-pattern được mô tả.
- **Using the Glob tool to verify the file's path exists before attempting to read it.**: Glob tìm đường dẫn có thể hữu ích khi chưa chắc vị trí, dù không thay bước đọc.
- **Passing the file path directly to an approved MCP resource for validation.**: Resource được phê duyệt có thể phục vụ validation nếu host đã tích hợp; không mặc nhiên là lạm dụng shell.

**Cần xem lại:** Lựa chọn khóa nguồn mất phần lệnh gọi; cần khôi phục nội dung trước khi dùng để chấm thi thử.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [MCP resources specification](https://modelcontextprotocol.io/specification/2025-06-18/server/resources)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**json, exists before attempting, MCP[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q64 · single choice · — not answered

An agent loop generating a long report hits a response where stop_reason comes back as "max_tokens" rather than "tool_use" or "end_turn", because the output was truncated before Claude could finish. The loop's control flow only branches on those two familiar values and falls through to the "end_turn" branch by default. What is the risk of that fallback behavior?

- ✅ **A.** The loop handles the cut-off response as a normal completion, so a partial report is returned as the final result and the run ends without another call
- **B.** The loop reads the response as a pending tool call, so it runs the tool handler with empty input and the conversation continues with a bad result
- **C.** The loop re-sends the same request with a larger max_tokens value, so the report is regenerated from the beginning and the run continues normally
- **D.** The loop raises an error on the unrecognised stop_reason, so the run aborts with an unhandled exception and the partial report is lost

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The loop handles the cut-off response as a normal completion, so a partial report is returned as the final result and the run ends without another call

Nội dung được khóa nguồn chọn: The loop handles the cut-off response as a normal completion, so a partial report is returned as the final result and the run ends without another call. max_tokens báo bị cắt, khác end_turn. Nếu nhánh mặc định coi nó là hoàn thành thì ứng dụng xuất báo cáo dở dang và kết thúc; cần nhánh riêng để báo lỗi, tiếp tục có kiểm soát hoặc điều chỉnh ngân sách.

#### Vì sao các phương án khác không phù hợp?

- **The loop re-sends the same request with a larger max_tokens value, so the report is regenerated from the beginning and the run continues normally**: The loop re-sends the same request with a larger max_tokens value, so the report is regenerated from the beginning and the run continues normally — Đoạn điều khiển đã cho không tăng max_tokens hay gửi lại request; hành vi đó phải được lập trình rõ.
- **The loop reads the response as a pending tool call, so it runs the tool handler with empty input and the conversation continues with a bad result**: The loop reads the response as a pending tool call, so it runs the tool handler with empty input and the conversation continues with a bad result — Nhánh mặc định là end_turn chứ không phải tool_use, nên không có căn cứ cho việc chạy tool rỗng.
- **The loop raises an error on the unrecognised stop_reason, so the run aborts with an unhandled exception and the partial report is lost**: The loop raises an error on the unrecognised stop_reason, so the run aborts with an unhandled exception and the partial report is lost — Code đã có fallback thay vì ném lỗi cho giá trị lạ, nên không tạo exception như mô tả.

**Tham khảo:**

- [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**run ends without another, larger max_tokens value, conversation continues, stop_reason[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q65 · single choice · — not answered

An AI agent running in Claude Code (or similar agentic harness with tools like Read, Write, Bash, Grep, Glob, and Model Context Protocol servers) is investigating a large payment processing module spanning 45 files. After reading the first 8 source files, the agent's responses are becoming noticeably less accurate—it is forgetting previously discussed code patterns and hasn't yet located all test files or traced critical payment flows. What is the most effective approach to complete this investigation without exceeding context limits or causing context degradation?

- ✅ **A.** Spawn subagents (or sub-tasks) to investigate specific questions (e.g., "find all test files for payment processing," "trace refund flow dependencies") while the main agent coordinates findings and preserves high- level context.
- **B.** Document all current findings in a summary report, clear context completely, then use that report as the sole reference for continuing the investigation.
- **C.** Clear context with /clear, then selectively re-read only the most critical files discovered so far, writing key findings to a scratchpad file that persists between context resets.
- **D.** Continue reading the remaining files in the main session, relying on Claude's extended context window to auto-truncate earlier messages as new files are loaded.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Spawn subagents (or sub-tasks) to investigate specific questions (e.g., "find all test files for payment processing," "trace refund flow dependencies") while the main agent coordinates findings and preserves high- level context.

Main context đã giảm chính xác sau tám file, nên tiếp tục đọc 37 file nữa làm nặng nguyên nhân. Subagent nhận câu hỏi hẹp như tìm test hay lần luồng refund để xử lý ngữ cảnh riêng, rồi coordinator tích hợp kết quả và giữ tổng quan.

#### Vì sao các phương án khác không phù hợp?

- **Clear context with /clear, then selectively re-read only the most critical files discovered so far, writing key findings to a scratchpad file that persists between context resets.**: Reset có scratchpad là phương án khả dĩ nhưng vẫn đặt toàn bộ điều tra lên một context.
- **Document all current findings in a summary report, clear context completely, then use that report as the sole reference for continuing the investigation.**: Chỉ dùng báo cáo làm tham chiếu duy nhất có thể mất bằng chứng chi tiết cần kiểm tra lại.
- **Continue reading the remaining files in the main session, relying on Claude's extended context window to auto-truncate earlier messages as new files are loaded.**: Auto-truncation không bảo đảm giữ đúng các dữ kiện quyết định đã đọc.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**payment processing, main agent coordinates findings, critical files discovered, clear context completely, auto-truncate earlier messages[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q66 · single choice · — not answered

An architect asks Claude Code to identify every React test file in a codebase where naming mixes `.test.tsx`, `.spec.tsx`, and older files simply ending in `Test.tsx`, spread across many nested feature directories. Only a list of matching file paths is needed, with no content inspection. Which tool is the most direct fit?

- ✅ **A.** Glob, using patterns such as **/*.test.tsx, */.spec.tsx, and **/*Test.tsx to list the test file paths in the codebase
- **B.** Grep, using output mode files_with_matches and a regex for describe calls to list the test file paths in the codebase
- **C.** Read, opening the Jest config file and using its testMatch setting to list the test file paths in nested feature folders
- **D.** Bash, running find from the project root with -name '*.test.tsx' to list the test file paths in nested feature folders

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Glob, using patterns such as **/*.test.tsx, **/*.spec.tsx, and **/*Test.tsx to list the test file paths in the codebase

Nội dung được khóa nguồn chọn: Glob, using patterns such as **/*.test.tsx, **/*.spec.tsx, and **/*Test.tsx to list the test file paths in the codebase. Only paths, no contents (chỉ đường dẫn, không đọc nội dung) là tác vụ khớp tên file. Glob với cả ba pattern bao phủ các kiểu .test.tsx, .spec.tsx và Test.tsx trong thư mục lồng mà không cần đoán nội dung test.

#### Vì sao các phương án khác không phù hợp?

- **Bash, running find from the project root with -name '*.test.tsx' to list the test file paths in nested feature folders**: Bash, running find from the project root with -name '*.test.tsx' to list the test file paths in nested feature folders — Lệnh chỉ tìm .test.tsx bỏ hai quy ước còn lại; shell có thể làm được nếu viết đủ nhưng không trực tiếp bằng Glob đã có.
- **Grep, using output mode files_with_matches and a regex for describe calls to list the test file paths in the codebase**: Grep, using output mode files_with_matches and a regex for describe calls to list the test file paths in the codebase — Tìm describe trong nội dung có thể bỏ test dùng cú pháp khác và bắt file không theo bộ tên cần tìm.
- **Read, opening the Jest config file and using its testMatch setting to list the test file paths in nested feature folders**: Read, opening the Jest config file and using its testMatch setting to list the test file paths in nested feature folders — Đọc Jest config không liệt kê file hiện có và có thể không phản ánh các test cũ theo nhiều quy ước.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**using patterns such as, nested feature, output mode files_with_matches[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q67 · single choice · — not answered

An architect is building a client-side agent loop against the Messages API for a data-cleanup task. The first response has stop_reason set to "tool_use" and contains a tool_use block requesting a file-listing tool. What should the loop do next to correctly continue the agentic execution?

- ✅ **A.** Run the tool, add its output as a tool_result block with the matching tool_use_id in a user message, and resend the history with the tool_use turn
- **B.** Run the tool, add its output as a tool_result block with the matching tool_use_id in an assistant message, and resend the history without the tool_use turn
- **C.** Run the tool, add its output as a plain text block naming the tool_use_id in a user message, and resend the history without the tool_use turn
- **D.** Run the tool, add its output as a plain text block naming the tool_use_id in an assistant message, and resend the history with the tool_use turn

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Run the tool, add its output as a tool_result block with the matching tool_use_id in a user message, and resend the history with the tool_use turn

Nội dung được khóa nguồn chọn: Run the tool, add its output as a tool_result block with the matching tool_use_id in a user message, and resend the history with the tool_use turn. stop_reason=tool_use là yêu cầu chạy tool rồi tiếp tục từ kết quả có liên kết. Giữ lượt assistant chứa tool_use trong lịch sử, thêm user/tool_result với tool_use_id đúng, rồi gửi lại hội thoại để model dùng kết quả.

#### Vì sao các phương án khác không phù hợp?

- **Run the tool, add its output as a tool_result block with the matching tool_use_id in an assistant message, and resend the history without the tool_use turn**: Run the tool, add its output as a tool_result block with the matching tool_use_id in an assistant message, and resend the history without the tool_use turn — Sai role trả kết quả và còn bỏ lượt tool_use, làm mất quan hệ yêu cầu–kết quả.
- **Run the tool, add its output as a plain text block naming the tool_use_id in a user message, and resend the history without the tool_use turn**: Run the tool, add its output as a plain text block naming the tool_use_id in a user message, and resend the history without the tool_use turn — Text nhắc ID không thay block tool_result; bỏ lượt yêu cầu cũng làm mất cấu trúc hội thoại.
- **Run the tool, add its output as a plain text block naming the tool_use_id in an assistant message, and resend the history with the tool_use turn**: Run the tool, add its output as a plain text block naming the tool_use_id in an assistant message, and resend the history with the tool_use turn — Dù giữ lịch sử, plain text trong assistant không phải kết quả client tool ở user role.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**matching tool_use_id, stop_reason, text block naming[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q68 · single choice · — not answered

An architect is building a custom session picker for an internal tool and needs a way to enumerate every session on disk for a repository along with reading a particular session's full message history, without shelling out to the interactive CLI picker. Which SDK-exposed functions fit this need?

- **A.** getSessionMessages() for the session list, getSessionInfo() for one session's transcript
- ✅ **B.** listSessions() for the session list, getSessionMessages() for one session's transcript
- **C.** forkSession() for the session list, listSessions() for one session's transcript
- **D.** getSessionInfo() for the session list, forkSession() for one session's transcript

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** listSessions() for the session list, getSessionMessages() for one session's transcript

Nội dung được khóa nguồn chọn: listSessions() for the session list, getSessionMessages() for one session's transcript. Enumerate sessions và read one transcript là hai thao tác đọc khác nhau. listSessions trả danh sách/metadata, getSessionMessages trả message của phiên được chọn; đây là tên TypeScript, Python dùng snake_case tương ứng.

#### Vì sao các phương án khác không phù hợp?

- **getSessionInfo() for the session list, forkSession() for one session's transcript**: getSessionInfo() for the session list, forkSession() for one session's transcript — getSessionInfo xem thông tin một phiên, còn forkSession tạo nhánh hội thoại; không đúng cặp liệt kê/đọc transcript.
- **forkSession() for the session list, listSessions() for one session's transcript**: forkSession() for the session list, listSessions() for one session's transcript — forkSession không liệt kê, và listSessions không phải hàm đọc đầy đủ các message của một phiên.
- **getSessionMessages() for the session list, getSessionInfo() for one session's transcript**: getSessionMessages() for the session list, getSessionInfo() for one session's transcript — getSessionMessages đọc phiên đã chọn chứ không liệt kê mọi phiên; getSessionInfo không thay lịch sử message.

**Tham khảo:**

- [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**session list, getSessionMessages, Enumerate[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q69 · single choice · — not answered

An architect is choosing between Claude's citations feature and having subagents manually append plain-text bibliographies to their outputs, for a multi-source synthesis pipeline that must let end users click through to the exact passage supporting each generated statement. Which factor most favors using the citations feature?

- ✅ **A.** Citations tie individual claims in the output to character or page ranges in the supplied documents, so readers can open the quoted source text
- **B.** Citations record the publication date of each cited source beside the statement, so the pipeline needs no separate date-tracking step
- **C.** Citations compare figures across the cited sources and reconcile conflicting statistics, so the final answer states one consistent value
- **D.** Citations let the model retrieve relevant passages from the source set itself, so subagents can skip reading the documents before synthesis

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Citations tie individual claims in the output to character or page ranges in the supplied documents, so readers can open the quoted source text

Nội dung được khóa nguồn chọn: Citations tie individual claims in the output to character or page ranges in the supplied documents, so readers can open the quoted source text. Exact supporting passage (đoạn chứng minh chính xác) cần liên kết ở mức claim và vị trí nguồn. Citations gắn đầu ra với khoảng ký tự hoặc trang trong tài liệu được cấp, giúp người đọc mở phần bằng chứng; bibliography tự do chỉ liệt kê tài liệu không đảm bảo mapping chi tiết đó.

#### Vì sao các phương án khác không phù hợp?

- **Citations let the model retrieve relevant passages from the source set itself, so subagents can skip reading the documents before synthesis**: Citations let the model retrieve relevant passages from the source set itself, so subagents can skip reading the documents before synthesis — Citations định vị chứng cứ trong tài liệu đã cấp, không tự thay bước thu thập/đọc nguồn của pipeline.
- **Citations compare figures across the cited sources and reconcile conflicting statistics, so the final answer states one consistent value**: Citations compare figures across the cited sources and reconcile conflicting statistics, so the final answer states one consistent value — Gắn nguồn không tự hòa giải số liệu mâu thuẫn hoặc chọn một giá trị đúng duy nhất.
- **Citations record the publication date of each cited source beside the statement, so the pipeline needs no separate date-tracking step**: Citations record the publication date of each cited source beside the statement, so the pipeline needs no separate date-tracking step — Ngày xuất bản là metadata cần quản lý riêng nếu quan trọng; citation range không tự bảo đảm lưu ngày.

**Tham khảo:**

- [Citations](https://platform.claude.com/docs/en/build-with-claude/citations)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Citations tie individual, supporting, retrieve relevant passages, reconcile conflicting statistics, separate date-tracking step[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q70 · single choice · — not answered

An architect is drafting the handoff protocol for cases where an agent must escalate mid-process to a human supervisor who cannot see the conversation. The draft template currently has one field: a free-text "notes" box the agent fills in however it sees fit. What is the strongest improvement to make the handoffs reliably useful?

- ✅ **A.** Replace the notes field with required structured fields for customer details, suspected root cause, and recommended action, which the agent completes before escalating
- **B.** Remove the notes field and have the supervisor phone the customer at the start of each escalation to confirm the account details and the issue directly
- **C.** Keep the notes field as free text but add a system prompt guideline asking the agent to cover the customer, the likely cause, and the next step in each note
- **D.** Keep the notes field as free text but raise its character limit, giving the agent room to record the full context it gathered during the conversation

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Replace the notes field with required structured fields for customer details, suspected root cause, and recommended action, which the agent completes before escalating

Nội dung được khóa nguồn chọn: Replace the notes field with required structured fields for customer details, suspected root cause, and recommended action, which the agent completes before escalating. Human cannot see conversation (người nhận không thấy hội thoại) cần bản bàn giao đủ để hành động. Các trường bắt buộc về khách hàng, giả thuyết nguyên nhân và bước đề xuất tạo hợp đồng có thể kiểm tra thiếu sót, thay cho notes tự do không bảo đảm phủ nội dung.

#### Vì sao các phương án khác không phù hợp?

- **Remove the notes field and have the supervisor phone the customer at the start of each escalation to confirm the account details and the issue directly**: Remove the notes field and have the supervisor phone the customer at the start of each escalation to confirm the account details and the issue directly — Bắt khách kể lại gây mất công và có thể bỏ bằng chứng tool đã thu thập.
- **Keep the notes field as free text but raise its character limit, giving the agent room to record the full context it gathered during the conversation**: Keep the notes field as free text but raise its character limit, giving the agent room to record the full context it gathered during the conversation — Nhiều ký tự hơn tăng chỗ viết nhưng không bảo đảm ghi đúng ba phần cần xử lý.
- **Keep the notes field as free text but add a system prompt guideline asking the agent to cover the customer, the likely cause, and the next step in each note**: Keep the notes field as free text but add a system prompt guideline asking the agent to cover the customer, the likely cause, and the next step in each note — Prompt nhắc nội dung có ích nhưng không mạnh bằng schema có trường bắt buộc và kiểm tra trước handoff.

**Tham khảo:**

- [Customer support agent](https://platform.claude.com/docs/en/about-claude/use-case-guides/customer-support-chat)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**completes before escalating, conversation, supervisor phone, system prompt guideline[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q71 · single choice · — not answered

An architect is rolling out a GitHub MCP server for the whole engineering team. Every teammate has their own GitHub personal access token, and the config must be checked into the repo without ever committing a real secret. How should the architect configure this?

- **A.** Add the server with user scope in ~/.claude.json, and set the header to `Authorization: Bearer
- **B.** Add the server with local scope, and set the header to `Authorization: Bearer
- **C.** Add the server with project scope in .mcp.json, and add that file to .gitignore, with each teammate keeping their own token in the header of their local copy
- ✅ **D.** Add the server with project scope in .mcp.json, and set the header to `Authorization: Bearer ${GITHUB_TOKEN}`, with each teammate defining that variable in their shell environment

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add the server with project scope in .mcp.json, and set the header to `Authorization: Bearer ${GITHUB_TOKEN}`, with each teammate defining that variable in their shell environment

Nội dung được khóa nguồn chọn: Add the server with project scope in .mcp.json, and set the header to `Authorization: Bearer ${GITHUB_TOKEN}`, with each teammate defining that variable in their shell environment. Checked into repo without secret (commit cấu hình nhưng không commit token) cần tách cấu trúc dùng chung và giá trị cá nhân. Project-scope .mcp.json chứa biến ${GITHUB_TOKEN}; môi trường từng người cung cấp token khi chạy, không đưa bytes secret vào lịch sử Git.

#### Vì sao các phương án khác không phù hợp?

- **Add the server with user scope in ~/.claude.json, and set the header to `Authorization: Bearer **: Add the server with user scope in ~/.claude.json, and set the header to `Authorization: Bearer 
- **Add the server with local scope, and set the header to `Authorization: Bearer **: Add the server with local scope, and set the header to `Authorization: Bearer 
- **Add the server with project scope in .mcp.json, and add that file to .gitignore, with each teammate keeping their own token in the header of their local copy**: Add the server with project scope in .mcp.json, and add that file to .gitignore, with each teammate keeping their own token in the header of their local copy — Gitignore file khiến cấu hình không được đưa vào repo, trái yêu cầu chia sẻ file cấu hình.

**Tham khảo:**

- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Bearer, GITHUB_TOKEN, Checked into, teammate keeping their[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q72 · single choice · — not answered

An architect resumed a session and asked the agent to revert a file to a state from earlier in that same conversation, expecting the session itself to have preserved the file's old contents. The agent instead reports it can only see the file's current, edited contents on disk. What explains this behavior?

- **A.** The resume call loaded a different session ID than the original, so the file snapshots taken in that session were not available
- **B.** The resume call reloaded the transcript without earlier tool results, so the agent can read only what is currently on disk
- **C.** The resume call omitted fork_session, so the agent worked on the live files instead of a branched copy holding the earlier state
- ✅ **D.** The resume call replays the transcript but not file state, so reverting a file requires the separate file checkpointing feature

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The resume call replays the transcript but not file state, so reverting a file requires the separate file checkpointing feature

Nội dung được khóa nguồn chọn: The resume call replays the transcript but not file state, so reverting a file requires the separate file checkpointing feature. Resume khôi phục transcript (lịch sử hội thoại), không tự quay filesystem về quá khứ. Khôi phục file cần checkpoint đã được bật và lưu cho phiên đó hoặc một nguồn phiên bản khác như Git; không thể tạo snapshot quá khứ bằng thao tác resume hiện tại.

#### Vì sao các phương án khác không phù hợp?

- **The resume call loaded a different session ID than the original, so the file snapshots taken in that session were not available**: The resume call loaded a different session ID than the original, so the file snapshots taken in that session were not available — Không có bằng chứng chọn sai session ID; giới hạn được nêu vẫn tồn tại ngay khi resume đúng phiên.
- **The resume call omitted fork_session, so the agent worked on the live files instead of a branched copy holding the earlier state**: The resume call omitted fork_session, so the agent worked on the live files instead of a branched copy holding the earlier state — Fork hội thoại không đồng nghĩa sao chép filesystem thành một nhánh giữ bản file cũ.
- **The resume call reloaded the transcript without earlier tool results, so the agent can read only what is currently on disk**: The resume call reloaded the transcript without earlier tool results, so the agent can read only what is currently on disk — Tool results có thể xuất hiện trong transcript nhưng không tự phục hồi bytes của file trên đĩa.

**Tham khảo:**

- [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions)
- [Rewind file changes with checkpointing](https://code.claude.com/docs/en/agent-sdk/file-checkpointing)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**separate file checkpointing, session, ID, call omitted fork_session, resume call reloaded[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q73 · single choice · — not answered

An architect reviews a multi-agent research assistant and finds that each subagent independently implements its own retry logic, logging format, and rate-limit backoff, leading to inconsistent behavior across the system. Which change best aligns this design with the hub-and-spoke coordinator pattern's intended benefits?

- **A.** Paste one shared retry and backoff routine into each subagent's system prompt, leaving each subagent to apply it on its own
- ✅ **B.** Move the retry, logging and backoff policy into the coordinator, leaving subagents to report failures and results back to it
- **C.** Add a dedicated subagent that applies the retry, logging and backoff policy for the others, leaving the coordinator to route work
- **D.** Move retry handling into the coordinator and keep logging and backoff in each subagent, leaving them tuned to their own tools

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Move the retry, logging and backoff policy into the coordinator, leaving subagents to report failures and results back to it

Nội dung được khóa nguồn chọn: Move the retry, logging and backoff policy into the coordinator, leaving subagents to report failures and results back to it. Inconsistent retry/logging/backoff (phục hồi và log không nhất quán) cho thấy chính sách điều phối bị phân tán. Trong hub-and-spoke của tình huống, gom chính sách vào coordinator giúp áp dụng một cách cho mọi worker và để worker báo kết quả/lỗi theo hợp đồng chung; đây là chọn trách nhiệm kiến trúc, không cấm mọi retry cục bộ trong mọi hệ thống.

#### Vì sao các phương án khác không phù hợp?

- **Paste one shared retry and backoff routine into each subagent's system prompt, leaving each subagent to apply it on its own**: Paste one shared retry and backoff routine into each subagent's system prompt, leaving each subagent to apply it on its own — Dán routine vào prompt vẫn để từng model tự áp dụng và sao chép chính sách ở nhiều chỗ.
- **Move retry handling into the coordinator and keep logging and backoff in each subagent, leaving them tuned to their own tools**: Move retry handling into the coordinator and keep logging and backoff in each subagent, leaving them tuned to their own tools — Chỉ gom retry để logging/backoff phân tán vẫn giữ nguyên hai nguồn bất nhất đã nêu.
- **Add a dedicated subagent that applies the retry, logging and backoff policy for the others, leaving the coordinator to route work**: Add a dedicated subagent that applies the retry, logging and backoff policy for the others, leaving the coordinator to route work — Thêm policy subagent tạo bước điều phối mới dù coordinator đã là nơi có đủ góc nhìn để áp dụng quy tắc.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**backoff policy into, hub-and-spoke, backoff routine into, Move retry handling, dedicated subagent[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q74 · single choice · — not answered

An automated code reviewer flags many instances of a pattern (a broad except clause) as issues, but a large fraction of those flags are on lines where the pattern is intentional and acceptable, such as top-level error boundaries that log and re-raise. Reviewers are starting to ignore the tool's output because of the false-positive rate. What change would most directly reduce false positives while still catching genuine issues?

- **A.** Raise the confidence cutoff so the reviewer reports only its single highest-confidence finding in each file
- **B.** Instruct the reviewer to flag the pattern only in files where it appears more than three times in total
- **C.** Disable the broad except check for the files that produced the most flags, and keep it active elsewhere
- ✅ **D.** Add to the reviewer prompt a flagged and a permitted use of the pattern, each labeled with its verdict

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add to the reviewer prompt a flagged and a permitted use of the pattern, each labeled with its verdict

Nội dung được khóa nguồn chọn: Add to the reviewer prompt a flagged and a permitted use of the pattern, each labeled with its verdict. Intentional broad except (except rộng có chủ đích) cần phân biệt mẫu hợp lệ và lỗi thật. Cặp ví dụ flagged/permitted với verdict dạy ranh giới theo ngữ cảnh, như top-level boundary log và re-raise, thay vì cấm pattern một cách máy móc.

#### Vì sao các phương án khác không phù hợp?

- **Disable the broad except check for the files that produced the most flags, and keep it active elsewhere**: Disable the broad except check for the files that produced the most flags, and keep it active elsewhere — Tắt check theo file che luôn bug mới ở các file đó, không học ranh giới giữa dùng đúng và sai.
- **Instruct the reviewer to flag the pattern only in files where it appears more than three times in total**: Instruct the reviewer to flag the pattern only in files where it appears more than three times in total — Số lần xuất hiện không chứng minh tác động hay việc nuốt lỗi; một lần cũng có thể sai nghiêm trọng.
- **Raise the confidence cutoff so the reviewer reports only its single highest-confidence finding in each file**: Raise the confidence cutoff so the reviewer reports only its single highest-confidence finding in each file — Chỉ lấy một finding làm giảm recall nhưng không nhắm nguyên nhân nhầm pattern hợp lệ.

**Tham khảo:**

- [Increase output consistency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**reviewer prompt, broad except, appears more, single highest-confidence finding[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q75 · single choice · — not answered

An engineer asks the agent to investigate error handling in a legacy payment processing module spanning 15 files. After reading the first 8 files, the agent's responses are becoming noticeably less accurate—it's forgetting previously discovered code patterns and hasn't yet located all test files or traced the complete data flow. 

What's the most effective approach to complete this investigation?

- ✅ **A.** Spawn a subagent to explore the remaining files, providing a summary of discovered patterns as its initial context.
- **B.** Document a summary of findings so far in a file, then start fresh with a new context using that summary as reference.
- **C.** Close the current context with /clear and start fresh, re-reading only the most critical files.
- **D.** Use Grep to search for specific function names across remaining files, reducing the content loaded into context.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Spawn a subagent to explore the remaining files, providing a summary of discovered patterns as its initial context.

Giao phần còn lại cho subagent với tóm tắt mẫu đã tìm thấy tạo ngữ cảnh mới, vẫn giữ mạch điều tra thanh toán và giải phóng phiên chính.

#### Vì sao các phương án khác không phù hợp?

- **Use Grep to search for specific function names across remaining files, reducing the content loaded into context.**: Grep giảm lượng đọc nhưng chưa giải quyết việc đã quên mẫu.
- **Close the current context with /clear and start fresh, re-reading only the most critical files.**: Xóa ngay làm mất bằng chứng đã thu thập.
- **Document a summary of findings so far in a file, then start fresh with a new context using that summary as reference.**: Tóm tắt rồi khởi động lại có thể làm được, nhưng không giữ phiên chính sẵn sàng như delegation.

**Tham khảo:**

- [Claude Code — Subagents](https://code.claude.com/docs/en/sub-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**discovered, Use Grep, current context, findings so far[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q76 · single choice · — not answered

An engineer asks your agent to add comprehensive tests to a legacy codebase with 200 files and minimal existing test coverage. The engineer hasn't spent much time on the codebase, so they ask for help identifying which modules to prioritize. How should the agent decompose this open-ended task?

- ✅ **A.** Use Glob and Grep to map codebase structure, identify heavily-coupled modules, create a prioritized plan for high-impact areas, and revise as dependencies are discovered.
- **B.** Create a fixed testing schedule upfront based on directory structure, allocating equal effort to each top- level directory regardless of code complexity or importance.
- **C.** Systematically read all 200 files to create a complete function inventory before writing any tests, ensuring the testing plan accounts for everything from the beginning.
- **D.** Start writing tests for the first module alphabetically, using test failures and imports to discover related files organically.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use Glob and Grep to map codebase structure, identify heavily-coupled modules, create a prioritized plan for high-impact areas, and revise as dependencies are discovered.

“Comprehensive” chưa xác định thứ tự ưu tiên trong 200 file. Glob và Grep tạo bản đồ, rồi ưu tiên module ảnh hưởng lớn và cập nhật kế hoạch theo phụ thuộc vừa khám phá giúp khảo sát có mục tiêu mà không đọc tràn lan.

#### Vì sao các phương án khác không phù hợp?

- **Create a fixed testing schedule upfront based on directory structure, allocating equal effort to each top- level directory regardless of code complexity or importance.**: Chia đều theo thư mục bỏ qua rủi ro và mức phụ thuộc thực tế.
- **Systematically read all 200 files to create a complete function inventory before writing any tests, ensuring the testing plan accounts for everything from the beginning.**: Đọc hết trước trì hoãn giá trị và tiêu tốn ngữ cảnh không cần thiết.
- **Start writing tests for the first module alphabetically, using test failures and imports to discover related files organically.**: Thứ tự chữ cái không phản ánh tầm quan trọng hoặc tác động lỗi.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Use Glob, Comprehensive, level directory regardless, complete function inventory, first module alphabetically[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q77 · single choice · — not answered

An engineer sees an unfamiliar error message "SYNC_CONFLICT: entity version mismatch detected" in production logs but doesn't know which of the 12 services in the codebase generates it. They ask the agent to help locate the source code. What exploration approach will most efficiently find the responsible code?

- ✅ **A.** Use Grep to search for distinctive text from the error message (like "SYNC_CONFLICT" or "entity version mismatch"), then Read the matching files to understand context.
- **B.** Use Grep to find all files that import the project's error handling module, then Read those files to locate custom error definitions.
- **C.** Read the project's README and service configuration files to understand the architecture, then systematically Read source files in service directory.
- **D.** Use Glob to find files in directories commonly associated with error handling (such as errors/, exceptions/, or handlers/) across services, then Read each matching file.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use Grep to search for distinctive text from the error message (like "SYNC_CONFLICT" or "entity version mismatch"), then Read the matching files to understand context.

Có chuỗi lỗi đặc trưng nhưng chưa biết service nào sinh ra, nên Grep theo SYNC_CONFLICT thu hẹp trực tiếp tới mã chứa bằng chứng. Read các kết quả sau đó giải thích luồng và tránh đọc tuần tự cả 12 service.

#### Vì sao các phương án khác không phù hợp?

- **Use Glob to find files in directories commonly associated with error handling (such as errors/, exceptions/, or handlers/) across services, then Read each matching file.**: Tên thư mục lỗi chỉ là phỏng đoán nơi thông báo được định nghĩa.
- **Use Grep to find all files that import the project's error handling module, then Read those files to locate custom error definitions.**: Import module lỗi có thể xuất hiện nhiều nơi không sinh thông báo này.
- **Read the project's README and service configuration files to understand the architecture, then systematically Read source files in service directory.**: Đọc kiến trúc trước rộng hơn cần thiết khi đã có chuỗi tìm chính xác.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Use Grep, SYNC_CONFLICT, Use Glob, README[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q78 · single choice · — not answered

An engineer used Claude Code yesterday to investigate authentication flows in a legacy monolith, building up significant context over a 2-hour session. 

Today she wants to continue that specific investigation. 

She's worked on three other codebases since then and knows the session was named "auth-deep-dive". 

How should she resume?

- **A.** Start fresh and re-read the same files
- ✅ **B.** Use --resume auth-deep-dive to load that specific session by name
- **C.** Use --continue to pick up where the most recent conversation left off
- **D.** Use --session-id with the UUID from yesterday's session transcript file

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use --resume auth-deep-dive to load that specific session by name

Dùng --resume auth-deep-dive chọn đúng phiên có tên, giữ ngữ cảnh điều tra cũ dù đã làm ở nhiều dự án khác.

#### Vì sao các phương án khác không phù hợp?

- **Use --session-id with the UUID from yesterday's session transcript file**: session-id chỉ định định danh phiên; không phải lựa chọn tiếp tục theo tên được hỏi.
- **Use --continue to pick up where the most recent conversation left off**: --continue chọn phiên gần nhất, có thể là dự án khác.
- **Start fresh and re-read the same files**: Bắt đầu mới lãng phí ngữ cảnh đã tích lũy.

**Tham khảo:**

- [Claude Code — CLI reference](https://code.claude.com/docs/en/cli-reference)
- [Claude Agent SDK — Sessions](https://code.claude.com/docs/en/agent-sdk/sessions)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**auth-deep-dive, UUID, recent conversation left, Start fresh[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q79 · single choice · — not answered

An engineer used the agent yesterday to analyze a legacy authentication module, identifying two distinct refactoring approaches: extracting a microservice versus refactoring in-place. 

Today, they want to explore both approaches in depth–having the agent propose specific code changes for each–before deciding which to implement. 

What's the most effective way to structure this exploration?

- **A.** Resume yesterday's session to explore the first approach, then start a new session for the second, manually recreating the original context.
- ✅ **B.** Use fork_session to create two branches from yesterday's analysis, exploring one approach in each fork.
- **C.** Resume yesterday's session and explore both approaches sequentially within the same conversation thread.
- **D.** Start two fresh sessions, manually providing a summary of yesterday's analysis findings to establish context.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use fork_session to create two branches from yesterday's analysis, exploring one approach in each fork.

Fork từ phân tích cũ tạo hai hướng microservice và refactor tại chỗ độc lập, cùng thừa hưởng bằng chứng ban đầu để so sánh công bằng.

#### Vì sao các phương án khác không phù hợp?

- **Resume yesterday's session and explore both approaches sequentially within the same conversation thread.**: Làm tuần tự trong một hội thoại dễ lẫn giả định hai hướng.
- **Start two fresh sessions, manually providing a summary of yesterday's analysis findings to establish context.**: Phiên trắng cần dựng lại ngữ cảnh thủ công.
- **Resume yesterday's session to explore the first approach, then start a new session for the second, manually recreating the original context.**: Hướng thứ hai mất hoặc lệch nền phân tích gốc.

**Tham khảo:**

- [Claude Agent SDK — Sessions](https://code.claude.com/docs/en/agent-sdk/sessions)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**exploring one approach, explore both approaches, s analysis findings, manually recreating[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q80 · single choice · — not answered

An engineer used the agent yesterday to analyze a legacy authentication module, identifying two distinct refactoring approaches: extracting a microservice versus refactoring in-place. Today, they want to explore both approaches in depth—having the agent propose specific code changes for each—before deciding which to implement. What's the most effective way to structure this exploration?

- ✅ **A.** Use fork_session to create two branches from yesterday's analysis, exploring one approach in each fork.
- **B.** Start two fresh sessions, manually providing a summary of yesterday's analysis findings to establish context.
- **C.** Resume yesterday's session and explore both approaches sequentially within the same conversation thread.
- **D.** Resume yesterday's session to explore the first approach, then start a new session for the second, manually recreating the original context.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use fork_session to create two branches from yesterday's analysis, exploring one approach in each fork.

Fork session của ngày trước giữ nguyên phân tích authentication cho cả microservice và refactor tại chỗ. Mỗi nhánh giữ thay đổi và giả định riêng nên có thể so sánh trước khi cam kết một hướng.

#### Vì sao các phương án khác không phù hợp?

- **Resume yesterday's session and explore both approaches sequentially within the same conversation thread.**: Một hội thoại chứa hai hướng dễ mang quyết định của hướng trước sang hướng sau.
- **Resume yesterday's session to explore the first approach, then start a new session for the second, manually recreating the original context.**: Tạo lại ngữ cảnh thủ công dễ thiếu dữ kiện đã có trong session gốc.
- **Start two fresh sessions, manually providing a summary of yesterday's analysis findings to establish context.**: Hai session mới chỉ nhận bản tóm tắt nên mất tính đầy đủ của lịch sử.

**Tham khảo:**

- [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**exploring one approach, explore both approaches, manually recreating, s analysis findings[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q81 · single choice · — not answered

An engineer's exploration subagent spent 30 minutes analyzing a legacy payment system, reading 47 files and documenting data flows. The session was interrupted when the engineer's connection dropped. While away, a teammate merged a PR that renamed two utility functions. The engineer wants to continue the same exploration. What is the most effective approach to handle this situation?

- **A.** Launch a fresh subagent and include the prior transcript in the initial prompt for context.
- **B.** Launch a fresh subagent with a summary of prior findings.
- **C.** Resume the subagent from its previous transcript without mentioning the changes—the architecture understanding remains valid.
- ✅ **D.** Resume the subagent from its previous transcript and inform it about the renamed functions.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Resume the subagent from its previous transcript and inform it about the renamed functions.

Transcript cũ chứa 30 phút nghiên cứu có giá trị, nhưng tên hai hàm đã thay đổi. Resume kèm thông báo đổi tên giữ lịch sử và hướng agent cập nhật đúng phần lỗi thời thay vì hiểu rename là hàm biến mất.

#### Vì sao các phương án khác không phù hợp?

- **Launch a fresh subagent and include the prior transcript in the initial prompt for context.**: Chép toàn transcript sang agent mới tái tạo thủ công điều resume đã hỗ trợ.
- **Resume the subagent from its previous transcript without mentioning the changes—the architecture understanding remains valid.**: Không nói rename dễ làm agent dùng tên cũ trong tìm kiếm và đề xuất.
- **Launch a fresh subagent with a summary of prior findings.**: Tóm tắt cho agent mới có thể mất chi tiết vẫn còn trong transcript gốc.

**Tham khảo:**

- [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**functions, fresh subagent, prior transcript, architecture understanding remains[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q82 · single choice · — not answered

An engineer's exploration subagent spent 30 minutes analyzing a legacy payment system, reading 47 files and documenting data flows. 

The session was interrupted when the engineer's connection dropped. 

While away, a teammate merged a PR that renamed two utility functions. 

The engineer wants to continue the same exploration. 

What's the most effective approach?

- **A.** Launch a fresh subagent and include the prior transcript in the initial prompt for context.
- **B.** Launch a fresh subagent with a summary of prior findings.
- **C.** Resume the subagent from its previous transcript without mentioning the changes–the architecture understanding remains valid.
- ✅ **D.** Resume the subagent from its previous transcript and inform it about the renamed functions.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Resume the subagent from its previous transcript and inform it about the renamed functions.

Tiếp tục transcript của subagent và báo các hàm đổi tên giữ được hiểu biết 47 file, đồng thời sửa các tham chiếu đã lỗi thời.

#### Vì sao các phương án khác không phù hợp?

- **Resume the subagent from its previous transcript without mentioning the changes–the architecture understanding remains valid.**: Không báo thay đổi dễ tiếp tục theo tên hàm cũ.
- **Launch a fresh subagent with a summary of prior findings.**: Phiên mới chỉ có tóm tắt có thể mất chi tiết hữu ích.
- **Launch a fresh subagent and include the prior transcript in the initial prompt for context.**: Nạp transcript vào prompt mới kém trực tiếp hơn cơ chế resume.

**Tham khảo:**

- [Claude Code — Subagents](https://code.claude.com/docs/en/sub-agents)
- [Claude Agent SDK — Sessions](https://code.claude.com/docs/en/agent-sdk/sessions)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**functions, architecture understanding remains, fresh subagent, prior transcript[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q83 · single choice · — not answered

An engineering team notices that Claude occasionally provides answers beyond the company's internal policy documents. They want responses to rely only on approved documentation whenever possible. Which solution is MOST appropriate?

- **A.** Disable system prompts
- ✅ **B.** Use Retrieval-Augmented Generation (RAG)
- **C.** Increase temperature to 1.0
- **D.** Shorten every prompt

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use Retrieval-Augmented Generation (RAG)

Nội dung được khóa nguồn chọn: Use Retrieval-Augmented Generation (RAG). Approved documents (tài liệu được duyệt) cần được lấy vào context khi trả lời. RAG có bộ lọc nguồn được phê chuẩn cung cấp căn cứ phù hợp từng câu hỏi; vẫn cần yêu cầu trích dẫn, từ chối suy đoán khi thiếu bằng chứng và kiểm thử tuân thủ.

#### Vì sao các phương án khác không phù hợp?

- **Increase temperature to 1.0**: Increase temperature to 1.0 — Tăng temperature không ràng buộc model vào tài liệu công ty và có thể tăng biến thiên.
- **Shorten every prompt**: Shorten every prompt — Prompt ngắn hơn không tự chứa đủ chính sách cần tra cứu.
- **Disable system prompts**: Disable system prompts — Bỏ system prompt làm mất chỉ dẫn về nguồn được phép, trái với mục tiêu giới hạn căn cứ.

**Tham khảo:**

- [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**RAG, documents, Increase temperature, Shorten every prompt, Disable system prompts[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q84 · single choice · — not answered

An enterprise wants Claude responses to remain professional across every interaction. Where should tone instructions primarily reside?

- **A.** User prompt only
- ✅ **B.** System prompt
- **C.** API key description
- **D.** Retrieved documents

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** System prompt

Nội dung được khóa nguồn chọn: System prompt. Across every interaction (xuyên suốt tương tác) cần chỉ dẫn toàn cục về cách trả lời. System prompt là nơi đặt phong cách chuyên nghiệp cho phiên/API request, trong khi vẫn cần nội dung yêu cầu cụ thể và đánh giá chất lượng.

#### Vì sao các phương án khác không phù hợp?

- **Retrieved documents**: Retrieved documents — Tài liệu truy xuất là dữ liệu tham khảo, không phải nguồn đáng tin để định nghĩa chính sách phong cách hệ thống.
- **User prompt only**: User prompt only — Chỉ đặt trong từng user prompt đòi hỏi lặp lại và dễ bị thiếu ở những lượt khác.
- **API key description**: API key description — Mô tả API key không được đưa vào model như chỉ dẫn phong cách hội thoại.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**System prompt, Across every interaction, API, Retrieved documents, User prompt, API key description[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q85 · single choice · — not answered

An invoice-extraction pipeline returns structured JSON that is missing the required `invoice_number` field, even though the number is clearly printed on the source PDF. The team wants to retry the extraction with targeted feedback so the model can correct the omission. Which retry design is most likely to succeed?

- **A.** Resend the PDF with a reworded system prompt that stresses schema-conformant JSON output, without naming the missing field or the first result
- ✅ **B.** Resend the PDF with the failed JSON and a message naming `invoice_number` as the required field that the previous output omitted
- **C.** Start a fresh request with the failed JSON and the validation error text, leaving the PDF out to keep the retry prompt small
- **D.** Resend the PDF and the unchanged prompt with the temperature lowered to 0, to make the extraction more consistent across attempts

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Resend the PDF with the failed JSON and a message naming `invoice_number` as the required field that the previous output omitted

Nội dung được khóa nguồn chọn: Resend the PDF with the failed JSON and a message naming `invoice_number` as the required field that the previous output omitted. Missing invoice_number despite present source (thiếu trường dù nguồn có) cần retry giữ cả bằng chứng và chẩn đoán lỗi. Gửi lại PDF, JSON lỗi và tên trường thiếu cho model biết cần sửa gì và lấy giá trị đúng ở đâu.

#### Vì sao các phương án khác không phù hợp?

- **Start a fresh request with the failed JSON and the validation error text, leaving the PDF out to keep the retry prompt small**: Start a fresh request with the failed JSON and the validation error text, leaving the PDF out to keep the retry prompt small — JSON lỗi và validation text không chứa số hóa đơn; bỏ PDF làm mất bằng chứng để điền đúng.
- **Resend the PDF and the unchanged prompt with the temperature lowered to 0, to make the extraction more consistent across attempts**: Resend the PDF and the unchanged prompt with the temperature lowered to 0, to make the extraction more consistent across attempts — Giữ nguyên prompt không chỉ ra lỗi cụ thể; temperature thấp cũng không bảo đảm tự phát hiện trường đã bỏ.
- **Resend the PDF with a reworded system prompt that stresses schema-conformant JSON output, without naming the missing field or the first result**: Resend the PDF with a reworded system prompt that stresses schema-conformant JSON output, without naming the missing field or the first result — Nhấn schema chung không nói invoice_number nào thiếu hoặc cho thấy lần trích trước, nên phản hồi kém tập trung hơn.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**PDF, JSON[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q86 · single choice · — not answered

An MCP server offers a templated resource to fetch specific documentation pages by ID. What is the correct URI syntax pattern utilized by the MCP Python SDK to represent this parameterized resource?

- ✅ **A.** Option A
- **B.** Option D
- **C.** Option C
- **D.** Option B

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Option A

MCP resource templates dùng biến trong URI để chỉ phần tham số, nhưng nguồn không còn URI nào trong các lựa chọn. Khóa nguồn trỏ tới một placeholder nên không thể kiểm tra cú pháp của lựa chọn được chọn hay so sánh ba lựa chọn còn lại.

#### Vì sao các phương án khác không phù hợp?

- **Option B**: Placeholder không có URI để đánh giá việc khai báo tham số.
- **Option C**: Không có cú pháp thật nên không xác định được lỗi URI cụ thể.
- **Option D**: Thiếu nội dung lựa chọn nên không thể so sánh với resource template chuẩn.

**Cần xem lại:** Cần khôi phục bốn URI gốc; không suy đoán nội dung đáp án từ chữ cái khóa.

**Tham khảo:**

- [MCP resources specification](https://modelcontextprotocol.io/specification/2025-06-18/server/resources)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Option A, MCP, URI, Option B, Option C, Option D[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q87 · single choice · — not answered

An onboarding agent walks a new user through account setup and needs to call create_profile immediately as the very first action of the conversation, before considering any other tool such as send_welcome_email or assign_default_settings. After that first call, the agent must be free either to call one of the remaining tools or to reply to the user in plain text, depending on what the user says. What is the best way to configure this?

- **A.** Use tool_choice: {"type": "none"} for the first turn so the model cannot call any tool, then switch to {"type": "auto"} afterward
- **B.** Use tool_choice: {"type": "any"} for the entire conversation so the model is always forced to pick from create_profile, send_welcome_email, and assign_default_settings
- ✅ **C.** Use tool_choice: {"type": "tool", "name": "create_profile"} for the first turn only, then switch to tool_choice: {"type": "auto"} for subsequent turns
- **D.** Order create_profile first in the tools array and leave tool_choice at {"type": "auto"} for the whole conversation

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use tool_choice: {"type": "tool", "name": "create_profile"} for the first turn only, then switch to tool_choice: {"type": "auto"} for subsequent turns

Nội dung được khóa nguồn chọn: Use tool_choice: {"type": "tool", "name": "create_profile"} for the first turn only, then switch to tool_choice: {"type": "auto"} for subsequent turns. Very first action và afterward free to reply (đầu tiên bắt buộc tool, sau đó tự do) cần cấu hình theo từng lượt: ép create_profile trong lượt đầu được hỗ trợ, rồi chuyển auto. Giữ ép tool suốt hội thoại sẽ cấm trả lời tự nhiên khi không cần công cụ.

#### Vì sao các phương án khác không phù hợp?

- **Use tool_choice: {"type": "any"} for the entire conversation so the model is always forced to pick from create_profile, send_welcome_email, and assign_default_settings**: Use tool_choice: {"type": "any"} for the entire conversation so the model is always forced to pick from create_profile, send_welcome_email, and assign_default_settings — any ép một công cụ nhưng không ép create_profile, lại ép tool ở mọi lượt về sau.
- **Order create_profile first in the tools array and leave tool_choice at {"type": "auto"} for the whole conversation**: Order create_profile first in the tools array and leave tool_choice at {"type": "auto"} for the whole conversation — Thứ tự khai báo không bảo đảm model chọn tool đầu tiên khi chế độ vẫn là auto.
- **Use tool_choice: {"type": "none"} for the first turn so the model cannot call any tool, then switch to {"type": "auto"} afterward**: Use tool_choice: {"type": "none"} for the first turn so the model cannot call any tool, then switch to {"type": "auto"} afterward — none cấm mọi tool ở lượt đầu, trực tiếp ngược yêu cầu tạo profile ngay.

**Cần xem lại:** Cần nêu model và chế độ thinking hỗ trợ forced tool_choice; một số model/settings hiện từ chối any/tool. Khóa đúng theo trường hợp có hỗ trợ, không phải cấu hình phổ quát.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**subsequent turns, assign_default_settings, "auto"} for the whole conversation, "auto"} afterward[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q88 · single choice · — not answered

An organization wants predictable outputs for automated invoice classification. Which API parameter should generally be LOWER?

- ✅ **A.** Temperature
- **B.** Max tokens
- **C.** Context window
- **D.** Prompt length

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Temperature

Nội dung được khóa nguồn chọn: Temperature. Khóa nguồn nói về cách lấy mẫu truyền thống: temperature thấp giảm biến thiên khi API/model hỗ trợ tham số. Nhưng predictable classification còn cần nhãn/schema và kiểm thử, không đồng nghĩa deterministic tuyệt đối. Tài liệu hiện hành đã hạn chế hoặc bỏ tham số này ở một số model và phiên bản API, nên không áp dụng như quy tắc chung cho Claude hiện tại.

#### Vì sao các phương án khác không phù hợp?

- **Max tokens**: Max tokens — Giảm max_tokens giới hạn chiều dài, có thể cắt kết quả trước khi hoàn tất chứ không ổn định lựa chọn nhãn.
- **Context window**: Context window — Context window là khả năng chứa dữ liệu, không phải nút chỉnh ngẫu nhiên của phân loại.
- **Prompt length**: Prompt length — Bớt prompt có thể mất tiêu chí và ví dụ cần thiết, không trực tiếp điều khiển lấy mẫu.

**Cần xem lại:** Lời khuyên hạ temperature phụ thuộc model/API cũ; tài liệu hiện hành deprecate sampling parameters ở các model mới. Cần nêu model và phiên bản API hoặc sửa câu.

**Tham khảo:**

- [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Temperature, API, Max tokens, Context window, Prompt length[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q89 · single choice · — not answered

Anthropic's tool use documentation states: "Write instructive error messages. Instead of generic errors like 'failed', include what went wrong and what Claude should try next." A billing dispute agent uses lookup_order, which catches all exceptions and returns a tool_result with is_error: true and the message "execution failed". Monitoring shows two failure modes: the agent retries the identical call until hitting the turn limit, or it immediately calls escalate_to_human without trying alternative tools. Which change follows the documented recommendation and gives Claude the information it needs to select the correct recovery action for each error type?

- **A.** Remove is_error: true and return the error details as normal tool content, so Claude reasons about the response as data rather than treating it as a flagged failure condition that biases retry behavior.
- ✅ **B.** Return error-type-specific messages with is_error: true, e.g., "order not found-try get_customer to search by phone" for data errors and "Database timeout (transient)-retry should succeed" for infrastructure errors.
- **C.** Implement retry logic with exponential backoff inside each tool implementation so transient errors are resolved transparently within the tool before any failure result is surfaced to Claude in the agentic loop.
- **D.** Add an error classification step in the agentic loop that intercepts tool errors before Claude sees them, tags each as "retry" "try_alternative," or "escalate," and adds that recommendation to the tool result.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return error-type-specific messages with is_error: true, e.g., "order not found-try get_customer to search by phone" for data errors and "Database timeout (transient)-retry should succeed" for infrastructure errors.

Thông báo theo loại lỗi cho Claude biết điều gì thất bại và hành động phục hồi phù hợp: tìm đơn bằng dữ liệu khác khi không thấy đơn, hoặc thử lại có giới hạn khi timeout. Giữ is_error:true để không biến thất bại thành kết quả thành công.

#### Vì sao các phương án khác không phù hợp?

- **Implement retry logic with exponential backoff inside each tool implementation so transient errors are resolved transparently within the tool before any failure result is surfaced to Claude in the agentic loop.**: Backoff xử lý được lỗi tạm thời nhưng không hướng dẫn lỗi dữ liệu hay công cụ thay thế.
- **Remove is_error: true and return the error details as normal tool content, so Claude reasons about the response as data rather than treating it as a flagged failure condition that biases retry behavior.**: Bỏ cờ lỗi làm mất tín hiệu thất bại dù nội dung mô tả có ích.
- **Add an error classification step in the agentic loop that intercepts tool errors before Claude sees them, tags each as "retry" "try_alternative," or "escalate," and adds that recommendation to the tool result.**: Phân loại tại vòng lặp có thể hữu ích nhưng thêm tầng và không trực tiếp sửa thông báo nghèo thông tin của tool.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Return error-type-specific messages, resolved transparently within, flagged failure condition, recommendation[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q90 · single choice · — not answered

Compliance requires that refunds exceeding $500 must automatically escalate to a human agent-this rule cannot be left to model discretio Despite clear system prompt instructions, production logs show the agent occasionally processes high-value refunds directly (3% failure rate) How should you achieve guaranteed compliance?

- **A.** Add few-shot examples to the prompt showing correct escalation behavior at various refund amounts ($40, $500, $600).
- ✅ **B.** Implement a hook to intercept tool calls when the refund process amount exceeds $500, block it and invoke human escalation.
- **C.** Modify the refund tool to return an error with message "Amount exceeds policy limit please escalate" when threshold is exceeded.
- **D.** Strengthen the system prompt with emphatic language: "CRITICAL POLICY! Refunds over $500 MUST trigger human escalation. NEVER process these directly!"

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Implement a hook to intercept tool calls when the refund process amount exceeds $500, block it and invoke human escalation.

“Cannot be left to model discretion” yêu cầu kiểm soát xác định trước khi hoàn tiền. Hook trước thực thi kiểm tra amount, từ chối khoản vượt $500 và kích hoạt handoff tạo ranh giới chính sách dù model đưa lời gọi sai.

#### Vì sao các phương án khác không phù hợp?

- **Modify the refund tool to return an error with message "Amount exceeds policy limit please escalate" when threshold is exceeded.**: Tool từ chối là lớp bảo vệ tốt nhưng chỉ báo lỗi chưa tự bảo đảm handoff.
- **Strengthen the system prompt with emphatic language: "CRITICAL POLICY! Refunds over $500 MUST trigger human escalation. NEVER process these directly!"**: Chữ in hoa vẫn là hướng dẫn xác suất, không phải chốt thực thi.
- **Add few-shot examples to the prompt showing correct escalation behavior at various refund amounts ($40, $500, $600).**: Ví dụ giúp chọn hành động nhưng không ngăn chắc mọi vi phạm.

**Cần xem lại:** Đề bị cắt chữ; hook phải chạy trước refund, không dùng PostToolUse để ngăn giao dịch đã xảy ra.

**Tham khảo:**

- [Hooks reference](https://code.claude.com/docs/en/hooks)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**invoke human escalation, Amount exceeds policy, CRITICAL POLICY, MUST, NEVER, various refund amounts[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q91 · single choice · — not answered

Documents arrive continuously throughout business hours and need structured data extracted. To reduce costs, you want to use the Message Batches API (50% discount, up-to-24-hour processing window). Your SLA specifies that extraction results must be available within 30 hours of document arrival with 99.9% reliability. Which batching strategy is most appropriate?

- ✅ **A.** Submit batches every 4 hours containing documents from that window
- **B.** Submit a single batch at end of day containing all documents from that day
- **C.** Use the real-time API for all documents instead of batch processing
- **D.** Submit batches every 6 hours containing documents from that window

**Answer:** A

<details><summary>Explanation</summary>

Gửi batch mỗi 4 giờ phù hợp nhất vì SLA 30 giờ được tính **từ lúc tài liệu đến**, bao gồm cả thời gian chờ gom batch và thời gian xử lý. Theo cửa sổ xử lý 24 giờ trong đề, tài liệu chờ tối đa khoảng 4 giờ trước khi gửi, nên tổng thời gian dự kiến theo giới hạn này là **4 + 24 = 28 giờ**, còn khoảng đệm 2 giờ để nhận và kiểm tra kết quả. Phương án này vẫn hưởng mức giảm giá 50% của Message Batches API; gom thành một batch lớn cuối ngày không mặc nhiên được giảm giá thêm. [Tài liệu Anthropic](https://platform.claude.com/docs/en/build-with-claude/batch-processing#pricing)

Các lựa chọn còn lại kém phù hợp vì:

- **Gửi mỗi 6 giờ:** dùng hết ngân sách thời gian **6 + 24 = 30 giờ**, không còn khoảng đệm cho việc gửi, lấy kết quả hoặc xử lý sự cố.
- **Gửi một batch cuối ngày:** đề không nêu độ dài ngày làm việc. Nếu tài liệu đầu ngày phải chờ 8 giờ, tổng thời gian có thể là **8 + 24 = 32 giờ**, vượt SLA. Không đủ dữ kiện để khẳng định phương án này phù hợp.
- **Dùng API thời gian thực cho tất cả tài liệu:** có thể giảm độ trễ, nhưng bỏ lợi ích giảm giá batch cho toàn bộ khối lượng, trong khi gửi mỗi 4 giờ phù hợp hơn với mục tiêu cân bằng chi phí và thời gian.

**Lưu ý về độ tin cậy:** 28 giờ là phép tính ngân sách thời gian, **không phải bảo đảm thành công 99,9%**. Anthropic nêu rõ batch có thể hết hạn sau 24 giờ khi vẫn còn request chưa hoàn tất. Muốn đáp ứng SLA thực tế cần thêm giám sát, kiểm tra kết quả và retry/fallback có kiểm soát thời hạn. [Giới hạn của Batch API](https://platform.claude.com/docs/en/build-with-claude/batch-processing#batch-limitations)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**batch, Message Batches API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q92 · single choice · — not answered

During a billing dispute resolution, your agent successfully retrieves customer info via get_customer and order details via lookup_order, but when attempting to call process_refund, the tool returns a timeout error. The agent has enough information to explain the charges and verify refund eligibility, but cannot actually process the refund due to the backend failure. What approach best balances first-contact resolution with appropriate error handling?

- **A.** Implement automatic retries with exponential backoff for process_refund, keeping the conversation open until the refund is successfully processed
- ✅ **B.** Explain the billing, confirm refund eligibility, acknowledge the system issue preventing immediate processing, and offer escalation or retry later
- **C.** Escalate immediately to a human agent since the refund action cannot be completed
- **D.** Confirm the refund will be processed and close the conversation, since the system has all necessary information to complete it automatically

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Explain the billing, confirm refund eligibility, acknowledge the system issue preventing immediate processing, and offer escalation or retry later

Giải thích khoản thu và điều kiện hoàn đã xác minh, nói rõ thực thi hoàn tiền thất bại và đưa lựa chọn chuyển người hoặc retry sau. Nhờ đó vẫn giải quyết phần hữu ích mà không báo sai tiền đã chuyển.

#### Vì sao các phương án khác không phù hợp?

- **Confirm the refund will be processed and close the conversation, since the system has all necessary information to complete it automatically**: Đóng ca bằng lời hứa đã xử lý khẳng định kết quả tool timeout chưa xác nhận.
- **Escalate immediately to a human agent since the refund action cannot be completed**: Chỉ chuyển ngay bỏ phí phần giải thích và kết quả kiểm tra điều kiện đã giúp được khách.
- **Implement automatic retries with exponential backoff for process_refund, keeping the conversation open until the refund is successfully processed**: Chờ retry vô hạn không có kết thúc có giới hạn và có thể hoàn trùng nếu chưa biết kết quả timeout.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**refund eligibility, all necessary information, Escalate immediately, Implement automatic retries[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q93 · single choice · — not answered

During a conversation about order tracking, your external system receives a webhook indicating the user's package has shipped. The user is actively chatting and will likely send a follow-up message soon. You want the assistant to naturally incorporate this status change in its next response. What's the most effective approach?

- **A.** Immediately send an API request with the update as a synthetic user message, generating an unsolicited assistant response.
- ✅ **B.** Add the current shipping status to the system prompt before the next API call.
- **C.** Append the status update as a prefix to the next user message before calling the API.
- **D.** Configure the assistant to call a get_order_status tool at the start of every response.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add the current shipping status to the system prompt before the next API call.

Cấp trạng thái vận chuyển đã xác minh trong yêu cầu tiếp theo để assistant trả lời tự nhiên khi người dùng nhắn. Cập nhật ngữ cảnh system theo khóa đạt việc này mà không tự gửi phản hồi; dữ liệu sự kiện cần đánh dấu rõ là dữ liệu ứng dụng.

#### Vì sao các phương án khác không phù hợp?

- **Immediately send an API request with the update as a synthetic user message, generating an unsolicited assistant response.**: Sinh trả lời không yêu cầu ngay lập tức ngắt cuộc trò chuyện chưa cần phản hồi mới.
- **Append the status update as a prefix to the next user message before calling the API.**: Tiền tố trạng thái ứng dụng tách rõ cũng có thể cấp dữ kiện, nhưng trộn với lời user làm mờ xuất xứ.
- **Configure the assistant to call a get_order_status tool at the start of every response.**: Tra trạng thái trước mọi phản hồi tốn lượt khi webhook đã xác minh và cấp cập nhật.

**Cần xem lại:** Cập nhật system là một cơ chế cấp dữ liệu, không phải duy nhất; ngữ cảnh ứng dụng đáng tin và tách rõ cũng có thể cấp dữ kiện webhook.

**Tham khảo:**

- [Create a Message](https://platform.claude.com/docs/en/api/messages/create)
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, assistant[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q94 · single choice · — not answered

During a conversation about order tracking, your external system receives a webhook indicating the user's package has shipped. 

The user is actively chatting and will likely send a follow-up message soon. 

You want the assistant to naturally incorporate this status change in its next response. 

What's the most effective approach?

- ✅ **A.** Add the current shipping status to the system prompt before the next API call.
- **B.** Immediately send an API request with the update as a synthetic user message, generating an unsolicited assistant response.
- **C.** Append the status update as a prefix to the next user message before calling the API.
- **D.** Configure the assistant to call a get_order_status tool at the start of every response.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add the current shipping status to the system prompt before the next API call.

Đưa trạng thái vận chuyển đáng tin mới nhất vào ngữ cảnh dùng cho yêu cầu API kế tiếp, để trợ lý sử dụng khi người dùng nói tiếp. Cập nhật ngữ cảnh hệ thống có phân định rõ là cách triển khai theo đáp án; ứng dụng phải làm mới trạng thái và không trình bày dữ liệu ngoài như chỉ dẫn chính sách mới.

#### Vì sao các phương án khác không phù hợp?

- **Immediately send an API request with the update as a synthetic user message, generating an unsolicited assistant response.**: Lượt tổng hợp ngay lập tức tạo phản hồi không được yêu cầu thay vì chờ lần trả lời tự nhiên kế tiếp.
- **Append the status update as a prefix to the next user message before calling the API.**: Tiền tố tin nhắn người dùng có thể truyền dữ liệu nếu phân định cẩn thận, nhưng trộn trạng thái ứng dụng với lời thực của người dùng thay vì giữ nguồn ngữ cảnh riêng rõ ràng.
- **Configure the assistant to call a get_order_status tool at the start of every response.**: Thăm dò mỗi phản hồi thêm độ trễ và công việc gọi công cụ dù ứng dụng đã có trạng thái webhook đáng tin.

**Tham khảo:**

- [Context compaction](%5C%22https%3A//www.anthropic.com/research/effective-context-engineering-for-ai-agents%5C%22)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, assistant[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q95 · single choice · — not answered

During a highly complex, multi-phase refactoring task, the context window risks becoming exhausted by verbose discovery output before any code is modified. What built-in mechanism is designed to mitigate this during the planning phase?

- **A.** The Message Batches API.
- **B.** The --json-schema CLI flag, which forces discovery output to be heavily compressed.
- **C.** The /compact command run automatically inside a PreToolUse hook.
- ✅ **D.** The Explore subagent, which isolates verbose discovery output and returns summarized findings to the main conversation.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The Explore subagent, which isolates verbose discovery output and returns summarized findings to the main conversation.

Nội dung được khóa nguồn chọn: The Explore subagent, which isolates verbose discovery output and returns summarized findings to the main conversation.. Verbose discovery before modification (khám phá dài trước chỉnh sửa) cần cô lập phần tìm kiếm. Explore là agent chỉ đọc chuyên tìm và phân tích codebase; nó trả phát hiện để phiên chính dành dung lượng cho lập luận và lập kế hoạch.

#### Vì sao các phương án khác không phù hợp?

- **The /compact command run automatically inside a PreToolUse hook.**: The /compact command run automatically inside a PreToolUse hook. — /compact có thể giảm lịch sử nhưng đề xuất tự chạy bên trong hook không phải cơ chế khám phá được mô tả.
- **The Message Batches API.**: The Message Batches API. — Batch giảm đơn giá cho công việc chờ được, không cô lập log khám phá của phiên lập kế hoạch.
- **The --json-schema CLI flag, which forces discovery output to be heavily compressed.**: The --json-schema CLI flag, which forces discovery output to be heavily compressed. — --json-schema ràng buộc cấu trúc đầu ra, không tự nén toàn bộ kết quả đọc file hay tạo cửa sổ riêng.

**Tham khảo:**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**The Explore, verbose discovery output, PreToolUse, Message Batches API, CLI[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q96 · single choice · — not answered

During a multi-source research workflow, what is the primary risk to information provenance when intermediate findings are compressed using standard summarization?

- **A.** The model's extended thinking budget is exhausted before synthesis can occur.
- ✅ **B.** Source attribution is silently lost unless structured claim-source mappings are explicitly required and preserved.
- **C.** It triggers a PreToolUse hook that blocks the synthesis agent from reading the data.
- **D.** The context window automatically truncates the middle sections of the summary.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Source attribution is silently lost unless structured claim-source mappings are explicitly required and preserved.

Nội dung được khóa nguồn chọn: Source attribution is silently lost unless structured claim-source mappings are explicitly required and preserved.. Information provenance (nguồn gốc thông tin) mất khi tóm tắt giữ ý nhưng bỏ liên kết giữa từng khẳng định và bằng chứng. Bảo toàn ánh xạ claim-source qua mỗi bước cho phép truy ngược chính xác, thay vì chỉ giữ một danh sách link rời.

#### Vì sao các phương án khác không phù hợp?

- **The model's extended thinking budget is exhausted before synthesis can occur.**: The model's extended thinking budget is exhausted before synthesis can occur. — Ngân sách suy luận là giới hạn tài nguyên khác; nó không giải thích việc mất liên kết nguồn khi nén nội dung.
- **The context window automatically truncates the middle sections of the summary.**: The context window automatically truncates the middle sections of the summary. — Không có quy tắc rằng phần giữa summary tự động bị cắt; việc bỏ metadata có thể xảy ra ngay trong bản tóm tắt ngắn.
- **It triggers a PreToolUse hook that blocks the synthesis agent from reading the data.**: It triggers a PreToolUse hook that blocks the synthesis agent from reading the data. — Tóm tắt không mặc định kích hoạt một hook chặn đọc dữ liệu.

**Tham khảo:**

- [Citations](https://platform.claude.com/docs/en/build-with-claude/citations)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**structured claim-source mappings, Information provenance, exhausted before synthesis, window automatically truncates, PreToolUse[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q97 · single choice · — not answered

During an extended codebase exploration session, the context window fills with verbose discovery output and tool results, leading to degraded reasoning. Which built-in command is designed to mitigate this issue while preserving key session findings?

- **A.** / clear
- ✅ **B.** / compact
- **C.** fork_session
- **D.** / init

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** / compact

Cửa sổ đầy nhưng cần giữ phát hiện chính nên /compact nén lịch sử thay vì xóa sạch. Nó giảm ngữ cảnh sử dụng và cố giữ thông tin quan trọng, nhưng vẫn nên lưu các chi tiết không được mất ra ghi chú bền vững.

#### Vì sao các phương án khác không phù hợp?

- **/ clear**: Clear bỏ lịch sử hiện tại thay vì tóm tắt phát hiện cần giữ.
- **/ init**: Init phục vụ thiết lập hướng dẫn dự án, không nén hội thoại dài.
- **fork_session**: Fork tạo nhánh ngữ cảnh, không trực tiếp thu gọn lịch sử đã đầy.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**compact, clear, init, fork_session[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q98 · single choice · — not answered

During code generation, Claude introduces several bugs. Two bugs are highly coupled, interacting with the same state object, while a third bug is a minor typo in an unrelated utility file. What is the recommended strategy for addressing these issues through iterative refinement?

- **A.** Use a PostToolUse hook to programmatically decouple the bugs before sending them to Claude.
- ✅ **B.** Fix the interacting problems in a single detailed message, and use sequential iteration to fix the independent issue.
- **C.** Submit all three issues in a single prompt to save tokens.
- **D.** Fix the independent typo first, run the /compact command, and then address the interacting bugs.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Fix the interacting problems in a single detailed message, and use sequential iteration to fix the independent issue.

Hai lỗi cùng state tương tác nhau nên cần mô tả cùng lúc để sửa nhất quán. Lỗi typo độc lập có thể xử lý trong vòng tiếp theo, giữ phản hồi tập trung và cho phép kiểm chứng từng thay đổi riêng.

#### Vì sao các phương án khác không phù hợp?

- **Submit all three issues in a single prompt to save tokens.**: Gom cả typo độc lập trộn việc không liên quan với cặp lỗi cần phối hợp.
- **Fix the independent typo first, run the /compact command, and then address the interacting bugs.**: Compact sau typo không giải quyết quan hệ phụ thuộc giữa hai lỗi chính.
- **Use a PostToolUse hook to programmatically decouple the bugs before sending them to Claude.**: PostToolUse không tự tái cấu trúc nguyên nhân lỗi hay tách state mà không có mã xử lý cụ thể.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**interacting, Submit all three, PostToolUse[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q99 · single choice · — not answered

During initial testing, you notice that Claude doesn't seem to remember vocabulary words from earlier in the conversation. When a student asks "Can you quiz me on those words?", responds as if no words have been discussed. What is the most likely explanation?

- **A.** The model's context window has filled up, causing earlier conversation content to be dropped.
- ✅ **B.** You're not including prior messages in each API request—the stateless API doesn't retain conversation history.
- **C.** You need to enable conversation persistence by passing a session ID parameter with each API call.
- **D.** Your system prompt needs explicit instructions telling Claude to remember information from earlier turns.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** You're not including prior messages in each API request—the stateless API doesn't retain conversation history.

Đưa các lượt học từ vựng trước vào mỗi yêu cầu Messages để model có danh sách cần hỏi. API không trạng thái không tự lấy lại những lần gọi trước.

#### Vì sao các phương án khác không phù hợp?

- **Your system prompt needs explicit instructions telling Claude to remember information from earlier turns.**: Lệnh “hãy nhớ” không cấp được từ vựng đang thiếu trong yêu cầu.
- **You need to enable conversation persistence by passing a session ID parameter with each API call.**: Chỉ mã phiên không khiến Messages API thông thường giữ các lượt hội thoại.
- **The model's context window has filled up, causing earlier conversation content to be dropped.**: Tình huống ngắn không chứng minh ngữ cảnh đầy; cần kiểm tra lịch sử được gửi trước.

**Tham khảo:**

- [Create a Message](https://platform.claude.com/docs/en/api/messages/create)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, conversation, explicit instructions telling, ID[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q100 · single choice · — not answered

During long-running customer support sessions, an agent repeatedly summarizes the conversation history. Over time, it forgets the customer's exact account ID and order amount. What architectural pattern best prevents this specific context degradation?

- **A.** Switching to a model with a larger context window and disabling summarization entirely.
- ✅ **B.** Extracting transactional facts into an immutable "case facts" block positioned at the start of the context window.
- **C.** Utilizing the ---resume flag to inject the entire historical database record.
- **D.** Increasing the summarization frequency to occur every 3 turns instead of every 10 turns.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Extracting transactional facts into an immutable "case facts" block positioned at the start of the context window.

Nội dung được khóa nguồn chọn: Extracting transactional facts into an immutable "case facts" block positioned at the start of the context window.. Exact account ID and amount (định danh và tiền chính xác) không nên chỉ tồn tại trong văn xuôi bị tóm tắt nhiều lần. Khối case facts bảo toàn giá trị đã xác minh, tách khỏi phần kể chuyện có thể nén; cập nhật dữ kiện phải có kiểm soát thay vì âm thầm viết lại.

#### Vì sao các phương án khác không phù hợp?

- **Increasing the summarization frequency to occur every 3 turns instead of every 10 turns.**: Increasing the summarization frequency to occur every 3 turns instead of every 10 turns. — Tóm tắt thường hơn tăng số lần có thể mất hoặc làm tròn dữ kiện, không tạo bản giữ nguyên.
- **Utilizing the ---resume flag to inject the entire historical database record.**: Utilizing the ---resume flag to inject the entire historical database record. — ---resume bị viết sai cờ và resume không tự truy xuất toàn bộ database hay dựng khối dữ kiện bất biến.
- **Switching to a model with a larger context window and disabling summarization entirely.**: Switching to a model with a larger context window and disabling summarization entirely. — Context lớn chỉ trì hoãn giới hạn; tắt nén hoàn toàn không phải chiến lược bền vững cho phiên kéo dài.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Extracting transactional facts, ID, summarization frequency, entire historical database, disabling summarization entirely[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q101 · single choice · — not answered

During QA testing, you notice that Claude follows your system prompt guidelines consistently in the first 10-15 turns, but by turn 25-30, responses begin deviating—using informal tone when formality was specified, occasionally skipping required formatting, or providing information types the guidelines restrict. Conversation length is well within context limits (typically 30,000 tokens out of 200,000 available). What's the most effective approach to maintain consistent behavior throughout extended conversations?

- **A.** Move behavioral guidelines from the system prompt into the first user message.
- ✅ **B.** Insert user-role messages that reinforce critical guidelines at natural conversation breakpoints, especially before complex requests.
- **C.** Implement post-response validation that regenerates each response until it conforms to the specified guidelines.
- **D.** Automatically start a new conversation after 20 turns, passing a summary of the prior context to maintain continuity.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Insert user-role messages that reinforce critical guidelines at natural conversation breakpoints, especially before complex requests.

Nhắc lại quy tắc thiết yếu gần tác vụ phức tạp hoặc điểm chuyển tự nhiên, đồng thời giữ chúng trong system. Cách này tăng độ nổi bật mà không đặt lại toàn bộ hội thoại.

#### Vì sao các phương án khác không phù hợp?

- **Implement post-response validation that regenerates each response until it conforms to the specified guidelines.**: Sinh lại đến khi đạt validation tăng độ trễ và chưa xử lý vì sao phản hồi đầu lệch.
- **Automatically start a new conversation after 20 turns, passing a summary of the prior context to maintain continuity.**: Đặt lại cứng sau hai mươi lượt bỏ sắc thái hữu ích khi chưa chứng minh số lượt là nguyên nhân.
- **Move behavioral guidelines from the system prompt into the first user message.**: Chuyển luật system sang tin user đầu làm giảm độ ưu tiên và vẫn để chúng ở xa.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Create a Message](https://platform.claude.com/docs/en/api/messages/create)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**especially before complex requests, Implement post-response validation, new conversation after, system prompt[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q102 · single choice · — not answered

During testing, you find that when a customer says "I need a refund for my recent purchase," the agent calls process_refund immediately – but populates the required 'order_id' parameter with a plausible-looking but fabricated value instead of first calling lookup_order to retrieve the actual order ID. The refund call fails because the fabricated ID doesn't exist. Which change directly addresses the root cause of the agent fabricating the 'order_id' value?

- **A.** Switch 'tool_choice' from "auto" to "any" to force the agent to make a tool call on every turn.
- ✅ **B.** Update the 'process_refund' tool description to explicitly state that 'order_id' must be obtained from a prior 'lookup_order' call and must never be assumed or invented.
- **C.** Pre-parse incoming customer messages to extract any order IDs mentioned, and inject them into the conversation context before passing to Claude.
- **D.** Add server-side validation that checks whether the 'order_id' exists in your database before executing the refund and returns an error to the agent if not.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Update the 'process_refund' tool description to explicitly state that 'order_id' must be obtained from a prior 'lookup_order' call and must never be assumed or invented.

Agent đang tạo order_id trước khi có bằng chứng từ lookup_order. Mô tả process_refund phải nói rõ nguồn tham số và cấm suy đoán, giúp model lập kế hoạch lấy ID trước; đây là cải thiện lựa chọn, còn bảo đảm bắt buộc cần kiểm tra phía server.

#### Vì sao các phương án khác không phù hợp?

- **Switch 'tool_choice' from "auto" to "any" to force the agent to make a tool call on every turn.**: Ép gọi một tool bất kỳ không buộc đó là lookup_order hay ID hợp lệ.
- **Pre-parse incoming customer messages to extract any order IDs mentioned, and inject them into the conversation context before passing to Claude.**: Khách không nhất thiết cung cấp ID nên trích message không giải quyết nguồn dữ liệu thiếu.
- **Add server-side validation that checks whether the 'order_id' exists in your database before executing the refund and returns an error to the agent if not.**: Validation ngăn hoàn sai nhưng chỉ phản ứng sau khi model đã bịa tham số.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**tool description, ID, tool_choice, IDs, Add server-side validation[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q103 · single choice · — not answered

During testing, you observe that in extended exploration sessions (30+ minutes), the agent starts giving inconsistent answers about code structure it discussed earlier. 

Engineers report having to repeat context about modules they've already explored. 

What's the most effective approach to address this?

- **A.** Switch to a higher-capacity model tier to provide more context window space for accumulated exploration data.
- **B.** Implement automatic context clearing every 15 minutes to ensure the agent starts with fresh, uncontaminated context.
- ✅ **C.** Have the agent maintain a scratchpad file that records key findings, referencing it for subsequent questions.
- **D.** Create summaries of all source files before exploration begins, loading only these compressed representations into context.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Have the agent maintain a scratchpad file that records key findings, referencing it for subsequent questions.

Scratchpad ghi các kết luận và đường dẫn bằng chứng làm bộ nhớ bền cho phiên dài; truy vấn sau không phụ thuộc hoàn toàn vào lịch sử hội thoại.

#### Vì sao các phương án khác không phù hợp?

- **Create summaries of all source files before exploration begins, loading only these compressed representations into context.**: Tóm tắt trước khi khảo sát không biết chi tiết nào thực sự quan trọng.
- **Switch to a higher-capacity model tier to provide more context window space for accumulated exploration data.**: Context lớn hơn không tự giải quyết việc truy xuất kiến thức đã phân tán.
- **Implement automatic context clearing every 15 minutes to ensure the agent starts with fresh, uncontaminated context.**: Xóa mỗi 15 phút làm mất liên tục điều tra.

**Tham khảo:**

- [Claude Code — Subagents](https://code.claude.com/docs/en/sub-agents)
- [Claude Code — Common workflows](https://code.claude.com/docs/en/common-workflows)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**records key findings, compressed representations into, accumulated exploration data, agent starts[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q104 · single choice · — not answered

During testing, you observe that in extended exploration sessions (30+ minutes), the agent starts giving inconsistent answers about context discussed earlier. Engineers report having to repeat context about modules they've already explored. What's the most effective approach to address this?

- ✅ **A.** Have the agent maintain a scratchpad file that records key findings, referencing it for subsequent questions.
- **B.** Implement automatic context clearing every 15 minutes to ensure the agent starts with fresh, uncontaminated context.
- **C.** Switch to a higher-capacity model tier to provide more context window space for accumulated exploration data.
- **D.** Create summaries of all source files before exploration begins, loading only these compressed representations into context.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Have the agent maintain a scratchpad file that records key findings, referencing it for subsequent questions.

Lưu kết luận kiến trúc, tên cụ thể, câu hỏi chưa giải quyết vào scratchpad và đọc ghi chú liên quan khi trả lời sau. Ghi chú bền giữ tri thức giá trị cao khi đầu ra khám phá lấn ngữ cảnh sống.

#### Vì sao các phương án khác không phù hợp?

- **Create summaries of all source files before exploration begins, loading only these compressed representations into context.**: Tóm tắt trước mọi tệp là việc dự đoán và có thể bỏ chi tiết chỉ xuất hiện khi điều tra thật.
- **Switch to a higher-capacity model tier to provide more context window space for accumulated exploration data.**: Dung lượng lớn trì hoãn áp lực nhưng không giữ hoặc tổ chức kết luận quan trọng.
- **Implement automatic context clearing every 15 minutes to ensure the agent starts with fresh, uncontaminated context.**: Xóa mỗi mười lăm phút làm mất bằng chứng hữu ích nếu chưa có bàn giao trạng thái bền.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [How Claude remembers your project](https://code.claude.com/docs/en/memory)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**records key findings, compressed representations into, accumulated exploration data, agent starts[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q105 · single choice · — not answered

Evaluation shows 94% extraction accuracy on short meeting transcripts (30 minutes) but only 68% on longer transcripts (>60 minutes) where discussions meander and key information is scattered throughout. Transcripts of both lengths fit within the model's context window. What pattern most effectively improves accuracy on complex, lengthy documents?

- **A.** Upgrade to a more capable model tier for the extraction task,
- ✅ **B.** Split lengthy transcripts Into chunks, extract from each chunk separately, then merge and deduplicate the results.
- **C.** Add a pre-extraction step where the model summarizes key discussions and conclusions before performing structured extraction.
- **D.** Add few-shot examples demonstrating correct extraction from lengthy meetings with scattered Information.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Split lengthy transcripts Into chunks, extract from each chunk separately, then merge and deduplicate the results.

Chia transcript dài, trích từng phần rồi hợp nhất và khử trùng kết quả. Phạm vi bằng chứng nhỏ giảm nhiễu, tăng phủ chi tiết phân tán; cần giữ tham chiếu liên phần khi ghép.

#### Vì sao các phương án khác không phù hợp?

- **Add few-shot examples demonstrating correct extraction from lengthy meetings with scattered Information.**: Ví dụ giúp nhận mẫu nhưng vẫn để toàn tài liệu lan man trong một ngữ cảnh trích.
- **Upgrade to a more capable model tier for the extraction task,**: Model lớn có thể giúp với phí cao hơn nhưng không trực tiếp tổ chức lại bằng chứng phân tán.
- **Add a pre-extraction step where the model summarizes key discussions and conclusions before performing structured extraction.**: Tóm tắt trước trích xuất dễ bỏ trường chính xác mà bước cấu trúc cần.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**transcripts, few-shot examples demonstrating, more capable model, performing structured extraction[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q106 · single choice · — not answered

How can a coordinator agent effectively execute multiple subagents in parallel to speed up a complex research task?

- **A.** By using the fork_session command for each subagent sequentially.
- **B.** By setting the concurrency frontmatter field to a value greater than 1.
- ✅ **C.** By emitting multiple Task tool calls within a single response turn.
- **D.** By invoking the parallel_execute method provided natively in the Agent SDK.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** By emitting multiple Task tool calls within a single response turn.

Nhiều công việc độc lập có thể được gửi trong cùng một response thay vì chờ từng agent. Runtime hỗ trợ song song sẽ thực thi các lời gọi đó đồng thời; việc gọi Task là thuật ngữ của nguồn và cần khớp với phiên bản harness.

#### Vì sao các phương án khác không phù hợp?

- **By invoking the parallel_execute method provided natively in the Agent SDK.**: Không nên suy đoán có method parallel_execute chỉ vì tên nghe phù hợp.
- **By using the fork_session command for each subagent sequentially.**: Fork tuần tự tạo nhánh lịch sử, không tự thực thi đồng thời các worker.
- **By setting the concurrency frontmatter field to a value greater than 1.**: concurrency không phải frontmatter phổ quát tự điều phối mọi agent.

**Cần xem lại:** API hiện hành có thể dùng Agent thay Task; câu gắn vào tên tool theo phiên bản nguồn.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**multiple, Agent SDK, subagent sequentially, concurrency frontmatter field[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q107 · single choice · — not answered

In a large organization, skill naming conflicts can occur. If a personal skill, a project-level skill, a plugin skill, and an enterprise managed skill all share the identical name, what is the correct priority order (from highest to lowest) that Claude Code uses to resolve the conflict?

- ✅ **A.** Enterprise > Personal > Project > Plugins
- **B.** Project > Enterprise > Personal > Plugins
- **C.** Plugins > Project > Personal > Enterprise
- **D.** Personal > Enterprise > Project > Plugins

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Enterprise > Personal > Project > Plugins

Nguồn chọn Enterprise > Personal > Project > Plugins. Phần enterprise trên personal trên project phù hợp với lựa chọn cùng tên không namespace; tuy nhiên plugin được gọi bằng namespace riêng và có thể cùng tồn tại, nên không thể coi cả bốn là một chuỗi ưu tiên ghi đè như đề khẳng định.

#### Vì sao các phương án khác không phù hợp?

- **Personal > Enterprise > Project > Plugins**: Đặt personal trên enterprise trái quy tắc cùng tên giữa các vị trí này.
- **Project > Enterprise > Personal > Plugins**: Project không ghi đè enterprise hay personal khi tên xung đột theo vị trí.
- **Plugins > Project > Personal > Enterprise**: Plugin có namespace riêng, không mặc nhiên thắng toàn bộ kỹ năng không namespace.

**Cần xem lại:** Khóa nguồn chỉ đúng một phần: plugin skills và kỹ năng tại vị trí khác cùng nạp do namespace. Cần biên tập lại câu trước khi dùng để chấm.

**Tham khảo:**

- [Extend Claude with skills](https://code.claude.com/docs/en/skills)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Enterprise, Personal > Enterprise > Project > Plugins, Project > Enterprise > Personal > Plugins, Plugins > Project > Personal > Enterprise[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q108 · single choice · — not answered

In a multi-agent system, a subagent times out querying a database. How should this error be propagated back to the coordinator agent?

- **A.** Propagate the exception directly to a top-level handler to terminate the entire workflow.
- **B.** Return a generic string {"error": "Operation failed"}.
- ✅ **C.** Return structured error context including the failure type, what was attempted, and partial results.
- **D.** Catch the timeout and return an empty result set marked as successful to keep the workflow moving.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return structured error context including the failure type, what was attempted, and partial results.

Timeout làm trạng thái truy vấn chưa biết; coordinator cần loại lỗi, bước đã thử và kết quả phần nào để quyết định retry hay dùng nguồn khác. Hợp đồng lỗi có cấu trúc bảo toàn tiến độ thay vì giả thành công rỗng hoặc làm sập toàn workflow.

#### Vì sao các phương án khác không phù hợp?

- **Catch the timeout and return an empty result set marked as successful to keep the workflow moving.**: Trả rỗng thành công làm coordinator tưởng đã kiểm tra và không tìm thấy dữ liệu.
- **Propagate the exception directly to a top-level handler to terminate the entire workflow.**: Dừng cả workflow bỏ kết quả của các agent khác và cơ hội phục hồi cục bộ.
- **Return a generic string {"error": "Operation failed"}.**: Operation failed không cho biết timeout, phạm vi đã làm hay dữ liệu còn sử dụng được.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)
- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**structured error context, coordinator, result set marked, exception directly, Operation failed[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q109 · single choice · — not answered

In addition to your CI pipeline, your organization has enabled Claude’s managed Code Review through the Claude GitHub App on this repository, and reviews run automatically on every pull request. Reviews average 18 findings per pull request. Developer feedback reveals three categories of unwanted noise: (1) style and formatting issues already enforced by your CI linter, (2) findings on automatically generated template code under src/gen/*, and (3) rendering-helper patterns that are intentional project conventions but are flagged because they resemble common anti-patterns. Only approximately four findings per pull request are genuine logic bugs. What is the most effective way to reduce this noise while preserving the detection of real issues?

- **A.** Add custom review instructions to a GitHub Actions workflow file, using the action’s prompt parameter to suppress duplicate lint findings, ignore generated template code, and impose stricter evidence requirements on rendering-related issues.
- **B.** Configure separate GitHub Actions workflow files for each code area: one for generated code with findings suppressed, one for rendering code with custom instructions, and one general workflow for everything else.
- **C.** Add detailed explanations to the project’s CLAUDE.md describing intentional patterns, stating that CI handles linting, and identifying src/gen/ as automatically generated code.
- ✅ **D.** Create a REVIEW.md file at the repository root containing skip rules for CI-enforced checks and generated files, together with a verification requirement that rendering-related findings cite a specific line demonstrating incorrect behavior.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Create a REVIEW.md file at the repository root containing skip rules for CI-enforced checks and generated files, together with a verification requirement that rendering-related findings cite a specific line demonstrating incorrect behavior.

Đây là managed Code Review qua Claude GitHub App. REVIEW.md mô tả riêng phạm vi và tiêu chuẩn bằng chứng cho reviewer, nên có thể bỏ lint trùng, mã sinh tự động và yêu cầu lỗi rendering có dòng chứng minh thay vì chỉ nhìn giống anti-pattern.

#### Vì sao các phương án khác không phù hợp?

- **Configure separate GitHub Actions workflow files for each code area: one for generated code with findings suppressed, one for rendering code with custom instructions, and one general workflow for everything else.**: Workflow GitHub Actions riêng không cấu hình trực tiếp dịch vụ managed đã bật.
- **Add custom review instructions to a GitHub Actions workflow file, using the action’s prompt parameter to suppress duplicate lint findings, ignore generated template code, and impose stricter evidence requirements on rendering-related issues.**: prompt của action áp dụng cho luồng action, không phải cấu hình managed Code Review này.
- **Add detailed explanations to the project’s CLAUDE.md describing intentional patterns, stating that CI handles linting, and identifying src/gen/ as automatically generated code.**: CLAUDE.md cung cấp quy ước hữu ích nhưng không nêu đủ skip rules và ngưỡng bằng chứng cụ thể như REVIEW.md được chọn.

**Tham khảo:**

- [Code Review](https://code.claude.com/docs/en/code-review)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**REVIEW, CI-enforced, Code Review, Claude GitHub App, Configure separate GitHub, GitHub Actions[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q110 · single choice · — not answered

In an extended codebase exploration session, Claude begins returning inconsistent answers and forgetting specific classes discovered earlier. Which combination of features best addresses this context degradation?

- **A.** Utilizing / clear and increasing the temperature parameter to 1.0.
- ✅ **B.** Using scratchpad files to persist key findings and using the /compact command to reduce context usage.
- **C.** Spawning parallel subagents without providing them explicit context.
- **D.** Relying entirely on the Message Batches API for asynchronous context processing.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Using scratchpad files to persist key findings and using the /compact command to reduce context usage.

Mất tên lớp đã khám phá cho thấy ngữ cảnh dài làm chi tiết khó truy cập. Scratchpad lưu phát hiện cụ thể ra ngoài hội thoại, còn /compact giảm lịch sử; kết hợp giữ điểm tựa bền vững và tạo chỗ cho điều tra tiếp.

#### Vì sao các phương án khác không phù hợp?

- **Utilizing / clear and increasing the temperature parameter to 1.0.**: Clear không lưu tóm tắt làm mất bằng chứng, tăng temperature không phục hồi dữ kiện.
- **Relying entirely on the Message Batches API for asynchronous context processing.**: Batch API xử lý request bất đồng bộ, không quản lý chất lượng context điều tra đang chạy.
- **Spawning parallel subagents without providing them explicit context.**: Subagent không được cấp phát hiện cần thiết không tự biết các lớp đã đọc trước đó.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**context, temperature parameter, Message Batches API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q111 · single choice · — not answered

In production, final reports frequently contain claims without proper source attribution. Investigation shows that while the web search and document analysis agents correctly attach citations to their outputs, the synthesis agent loses track of which sources support which conclusions when combining findings. What's the most effective architectural change?

- **A.** Maintain complete transcripts of all subagent interactions and add a citation-resolution agent to analyze logs and determine attributions before report generation.
- ✅ **B.** Require all subagents to output structured claim-source mappings that the synthesis agent must preserve and merge when combining findings from multiple sources.
- **C.** Add a verification step where the report generator uses semantic similarity matching against original sources to reconstruct which claims came from which documents.
- **D.** Have the coordinator inject source identifier prefixes into text before each handoff, then parse these prefixes at report generation to reconstruct citations.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Require all subagents to output structured claim-source mappings that the synthesis agent must preserve and merge when combining findings from multiple sources.

Giữ ánh xạ có cấu trúc giữa nhận định và nguồn qua mọi lần bàn giao, rồi hợp nhất ánh xạ cùng nội dung. Bước tổng hợp nhờ đó giữ đúng xuất xứ để viết báo cáo, không phải đoán lại sau.

#### Vì sao các phương án khác không phù hợp?

- **Add a verification step where the report generator uses semantic similarity matching against original sources to reconstruct which claims came from which documents.**: Dò ngữ nghĩa sau khi sinh có thể gắn nguồn tương tự nhưng không thực sự hỗ trợ nhận định.
- **Have the coordinator inject source identifier prefixes into text before each handoff, then parse these prefixes at report generation to reconstruct citations.**: Tiền tố trong văn bản dễ mất khi biến đổi hơn các trường nhận định–nguồn rõ ràng.
- **Maintain complete transcripts of all subagent interactions and add a citation-resolution agent to analyze logs and determine attributions before report generation.**: Phân tích lại toàn bộ hội thoại tốn thêm chi phí để khôi phục xuất xứ vốn có thể giữ ngay từ đầu.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**combining findings, semantic similarity matching, source identifier prefixes, Maintain complete transcripts[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q112 · single choice · — not answered

In production, you observe that simple fact-checking queries (e.g., "What year was the Paris Climate Agreement signed?") traverse all four subagents sequentially, consuming 40+ seconds and significant tokens per query. Complex comparative research benefits from the full pipeline. Your query distribution is diverse and evolving as users discover new applications. What's the most effective approach to optimize for varying query complexity?

- **A.** Create a fast-path for factual questions that bypasses subagents entirely, routing all other queries through the complete pipeline to ensure research thoroughness.
- ✅ **B.** Have the coordinator analyze each query and dynamically decide which subagents to invoke based on its assessment of query requirements.
- **C.** Implement pattern-based routing that categorizes queries by structure (single-fact vs. comparative vs. analytical) and maps each category to a predefined combination.
- **D.** Train a query complexity classifier on labeled historical data to predict optimal subagent combinations, retraining periodically as query patterns evolve.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Have the coordinator analyze each query and dynamically decide which subagents to invoke based on its assessment of query requirements.

Nhu cầu đa dạng và liên tục thay đổi khiến một pipeline cố định tốn công cho câu hỏi đơn giản. Cho coordinator chọn các chuyên gia cần thiết theo từng yêu cầu giữ pipeline đầy đủ khi cần và bỏ các bước không tạo giá trị.

#### Vì sao các phương án khác không phù hợp?

- **Train a query complexity classifier on labeled historical data to predict optimal subagent combinations, retraining periodically as query patterns evolve.**: Classifier lịch sử cần nhãn và bảo trì khi nhu cầu thay đổi.
- **Create a fast-path for factual questions that bypasses subagents entirely, routing all other queries through the complete pipeline to ensure research thoroughness.**: Chỉ tách câu hỏi sự kiện vẫn chạy thừa bước cho nhiều mức phức tạp khác.
- **Implement pattern-based routing that categorizes queries by structure (single-fact vs. comparative vs. analytical) and maps each category to a predefined combination.**: Quy tắc theo mẫu bị giới hạn bởi các loại đã định trước.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**coordinator analyze, query complexity, ensure research thoroughness, Implement pattern-based routing[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q113 · single choice · — not answered

Monitoring shows 12% of extractions fall Pydantic validation with specific errors like "expected float for quantity, got '2 to 3". Retrying these requests without modification produces failures. What's the most effective approach to recover from these validation failures?

- ✅ **A.** Send a follow-up request including the validation error, asking the model to correct its output
- **B.** Implement a secondary pipeline using a larger model tier to reprocess documents that fail validation
- **C.** Pre-process source documents to standardize problematic formats before sending them for extraction
- **D.** Set temperature to 0 to eliminate output variability and ensure consistent formatting

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Send a follow-up request including the validation error, asking the model to correct its output

Gửi lỗi Pydantic chính xác cùng kết quả đã thử và yêu cầu sửa. Phản hồi nhắm đúng kiểu quantity bị sai mà retry không đổi đang lặp lại.

#### Vì sao các phương án khác không phù hợp?

- **Set temperature to 0 to eliminate output variability and ensure consistent formatting**: Temperature bằng không có thể lặp ổn định cùng biểu diễn sai; xác định không đồng nghĩa đúng.
- **Pre-process source documents to standardize problematic formats before sending them for extraction**: Tiền xử lý có thể giúp định dạng nhưng chưa trực tiếp dùng phản hồi validation theo trường đã có.
- **Implement a secondary pipeline using a larger model tier to reprocess documents that fail validation**: Model lớn tăng phí trước khi thử tín hiệu sửa rẻ hơn đã có từ validation.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**follow-up request including, validation, eliminate output variability, standardize problematic formats[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q114 · single choice · — not answered

old_string parameter cannot find unique text to match — the file has repetitive docstrings, variable names, and structural patterns. What is a reliable way to complete this insertion?

- **A.** Use Bash to append the function definition to the end of the file using heredoc syntax
- **B.** Use Edit with an extremely long old_string capturing 30+ lines of context to guarantee uniqueness
- ✅ **C.** Use Read to load the file, add the function at the appropriate location, then Write the updated file
- **D.** Use Edit's replace_all parameter to target a common pattern and embed the new function in the replacement text

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use Read to load the file, add the function at the appropriate location, then Write the updated file

Đọc toàn tệp hiện tại, chèn hàm đúng vị trí rồi ghi nội dung mới khi không tìm được điểm neo Edit duy nhất. Giữ mọi phần không liên quan và kiểm tra diff.

#### Vì sao các phương án khác không phù hợp?

- **Use Edit with an extremely long old_string capturing 30+ lines of context to guarantee uniqueness**: Ba mươi dòng không bảo đảm duy nhất và tăng lượng văn bản phải khớp chính xác dễ vỡ.
- **Use Edit's replace_all parameter to target a common pattern and embed the new function in the replacement text**: replace_all sửa mọi mẫu khớp, có thể chèn hàm trùng tại vị trí không mong muốn.
- **Use Bash to append the function definition to the end of the file using heredoc syntax**: Nối cuối mù có thể đặt hàm ngoài lớp hoặc phạm vi cần thiết và bỏ kiểm tra cấu trúc.

**Cần xem lại:** Đề thiếu hàm và ngữ cảnh chèn dự định. Ghi lại toàn tệp cũng cần giữ thay đổi đồng thời; phải khôi phục chi tiết nguồn.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Use Read, Use Edit, old_string, Use Bash[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q115 · single choice · — not answered

Per-file passes on two interdependent files each recommend a different fix for what turns out to be the same underlying data-flow issue, and the two recommendations conflict. What architectural step should resolve this rather than picking one per-file recommendation at random?

- ✅ **A.** A separate cross-file integration pass that examines both files together and produces one recommendation based on the actual data flow
- **B.** Re-running each per-file pass a second time and keeping whichever recommendation is worded with higher confidence language
- **C.** Merging the two files into one before review so a single per-file pass can cover both without needing an integration step
- **D.** Asking the original generator to arbitrate between the two recommendations, since it has full context on why it wrote the code that way

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** A separate cross-file integration pass that examines both files together and produces one recommendation based on the actual data flow

Nội dung được khóa nguồn chọn: A separate cross-file integration pass that examines both files together and produces one recommendation based on the actual data flow. Conflicting fixes for one data flow (hai bản sửa xung đột cho cùng luồng) cần một lần kiểm tra ở phạm vi quan hệ. Integration pass đọc cả hai file và bằng chứng giúp chọn một phương án nhất quán, thay vì cộng các nhận xét cục bộ thành thay đổi mâu thuẫn.

#### Vì sao các phương án khác không phù hợp?

- **Re-running each per-file pass a second time and keeping whichever recommendation is worded with higher confidence language**: Re-running each per-file pass a second time and keeping whichever recommendation is worded with higher confidence language — Ngôn từ tự tin hơn không chứng minh bản sửa đúng quan hệ dữ liệu; lặp review cục bộ vẫn thiếu góc nhìn chung.
- **Merging the two files into one before review so a single per-file pass can cover both without needing an integration step**: Merging the two files into one before review so a single per-file pass can cover both without needing an integration step — Gộp file thay đổi cấu trúc code chỉ để phục vụ reviewer, không cần thiết để đọc chúng cùng nhau.
- **Asking the original generator to arbitrate between the two recommendations, since it has full context on why it wrote the code that way**: Asking the original generator to arbitrate between the two recommendations, since it has full context on why it wrote the code that way — Generator có ngữ cảnh nhưng cũng mang giả định của implementation; nên dùng pass tích hợp có bằng chứng thay vì tin người tạo.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**separate cross-file integration, keeping whichever recommendation, single per-file pass, two recommendations[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q116 · single choice · — not answered

Performance analysis reveals your context is composed of accumulated RAG results from all previous queries, which is crowding out conversation history and causing coherence degradation after 15+ turns. Which approach best addresses this issue?

- ✅ **A.** Implement a sliding window for RAG results from the last 2-3 queries while preserving conversation history
- **B.** Shift context budget to favor RAG results while reducing conversation history allocation
- **C.** Compress all RAG results into a consolidated summary document that updates incrementally after each retrieval
- **D.** Implement semantic deduplication to identify and remove redundant information across the accumulated RAG results and conversation turns

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Implement a sliding window for RAG results from the last 2-3 queries while preserving conversation history

Giới hạn ngữ cảnh truy xuất ở các truy vấn gần, giữ lịch sử hội thoại cần cho mạch trao đổi. Đoạn RAG cũ là bằng chứng theo việc, không tự là ký ức phải giữ mãi.

#### Vì sao các phương án khác không phù hợp?

- **Implement semantic deduplication to identify and remove redundant information across the accumulated RAG results and conversation turns**: Khử trùng bỏ lặp nhưng không chặn tăng trưởng từ nhiều đoạn truy xuất cũ khác nhau.
- **Shift context budget to favor RAG results while reducing conversation history allocation**: Tăng ngân sách truy xuất càng chèn ép ngữ cảnh hội thoại vốn đang mất.
- **Compress all RAG results into a consolidated summary document that updates incrementally after each retrieval**: Tóm tắt mọi lần truy xuất vẫn tích lũy dữ liệu không liên quan và dễ trộn bằng chứng khác nhau.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**RAG[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q117 · single choice · — not answered

Production logs reveal inconsistent error handling: when lookup_order fails, the agent sometimes retries 5+ times (wasteful when the order ID doesn't exist), sometimes escalates immediately (premature for temporary network issues), and sometimes asks users for clarification (inappropriate when the issue is a backend permission error). Investigation shows your MCP tool returns uniform error responses: "isError": true, "content": [ "type": "text", "text": "Operation failed" ] . The agent cannot distinguish between error types. What's the most effective improvement?

- **A.** Add few-shot examples to the system prompt demonstrating how to interpret error message patterns and select appropriate responses for each.
- **B.** Implement retry logic with exponential backoff in your MCP server for all errors, returning to the agent only after retries are exhausted.
- ✅ **C.** Enhance error responses with structured metadata: include errorCategory (transient/validation/permission), isRetryable boolean, and a description of what caused the failure.
- **D.** Create an analyze_error MCP tool the agent calls after any failure to determine the error category and recommended action.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Enhance error responses with structured metadata: include errorCategory (transient/validation/permission), isRetryable boolean, and a description of what caused the failure.

Trả loại lỗi, khả năng retry và nguyên nhân rõ để coordinator phân biệt lỗi tạm, đầu vào sai và thiếu quyền. Metadata cấu trúc giúp chọn chính sách khôi phục thay vì đoán từ thông báo chung.

#### Vì sao các phương án khác không phù hợp?

- **Implement retry logic with exponential backoff in your MCP server for all errors, returning to the agent only after retries are exhausted.**: Retry mọi lỗi không sửa được đơn không tồn tại hoặc thiếu quyền nếu điều kiện chưa đổi.
- **Add few-shot examples to the system prompt demonstrating how to interpret error message patterns and select appropriate responses for each.**: Ví dụ không phân biệt được loại lỗi khi kết quả đều chỉ một thông báo chung giống nhau.
- **Create an analyze_error MCP tool the agent calls after any failure to determine the error category and recommended action.**: Công cụ phân tích riêng thêm lượt để suy ra dữ kiện mà nơi phát sinh lỗi đã biết.

**Tham khảo:**

- [MCP tools specification: error handling](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/draft/server/tools.mdx)
- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Enhance error responses, MCP, select appropriate responses[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q118 · single choice · — not answered

Production logs show that when the agent handles complex billing disputes requiring 6+ tool calls, it sometimes exhausts its max_turns limit after gathering data and before completing resolution or escalating. The team's goal is to guarantee that every customer interaction ends with either a completed resolution or a human escalation, regardless of how the agent loop terminates. Which approach achieves this guarantee?

- ✅ **A.** Add orchestration-layer code that checks the agent's outcome after each loop termination - if the loop ended without a completed resolution or escalation, programmatically call escalate_to_human with the accumulated conversation context and tool results.
- **B.** Implement a pre-tool-use hook that counts tool invocations and terminates the loop with an automatic escalation once the agent reaches 80% of its remaining actions.
- **C.** Add system prompt instructions telling the agent to call escalate_to_human with a summary of its findings whenever it determines it cannot resolve the dispute.
- **D.** Split the workflow into two sequential agent invocations — a first agent gathers information via get_customer and lookup_order, then the second agent uses that data and handles process_refund or escalate_to_human, each with separate turn budgets.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add orchestration-layer code that checks the agent's outcome after each loop termination - if the loop ended without a completed resolution or escalation, programmatically call escalate_to_human with the accumulated conversation context and tool results.

“Regardless of how the loop terminates” đòi kiểm tra kết quả bên ngoài vòng agent. Bộ điều phối còn chạy được khi max_turns dừng model, nên nó kiểm tra đã giải quyết hay chưa và chủ động chuyển người kèm bằng chứng nếu chưa.

#### Vì sao các phương án khác không phù hợp?

- **Implement a pre-tool-use hook that counts tool invocations and terminates the loop with an automatic escalation once the agent reaches 80% of its remaining actions.**: Ngưỡng 80% không bao phủ mọi kiểu dừng hoặc lỗi ngoài hook.
- **Add system prompt instructions telling the agent to call escalate_to_human with a summary of its findings whenever it determines it cannot resolve the dispute.**: Prompt không thể làm model gọi tool sau khi đã hết lượt.
- **Split the workflow into two sequential agent invocations — a first agent gathers information via get_customer and lookup_order, then the second agent uses that data and handles process_refund or escalate_to_human, each with separate turn budgets.**: Hai agent vẫn có thể hết ngân sách mà chưa tạo kết quả cuối.

**Tham khảo:**

- [Hooks reference](https://code.claude.com/docs/en/hooks)
- [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**completed resolution, programmatically call escalate_to_human, automatic escalation once, prompt instructions telling, sequential agent invocations[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q119 · single choice · — not answered

Production monitoring shows that follow-up queries like "summarize what we learned about market trends" consistently take 40+ seconds. 

Investigation reveals the coordinator spawns the synthesis subagent for each summarization request, passing 80K+ tokens of accumulated findings. 

The coordinator already has these findings in its context from orchestrating the research. 

What's the most effective way to improve response time for these follow-up summaries?

- **A.** Pre-generate and cache summaries at multiple granularities whenever new findings accumulate.
- **B.** Enable prompt caching on the synthesis subagent to reduce the overhead of repeatedly transferring the same research findings.
- **C.** Spawn the synthesis subagent with reduced context and have it request specific findings from the coordinator on-demand.
- ✅ **D.** Have the coordinator handle straightforward summarization requests directly using its existing context, reserving subagent spawning for complex analysis.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Have the coordinator handle straightforward summarization requests directly using its existing context, reserving subagent spawning for complex analysis.

Coordinator đã có dữ liệu nên tự tóm tắt đơn giản tránh spawn và truyền lại 80K token; chỉ giao việc cần phân tích độc lập.

#### Vì sao các phương án khác không phù hợp?

- **Pre-generate and cache summaries at multiple granularities whenever new findings accumulate.**: Cache đa mức thêm công việc cho nhu cầu có thể trả lời ngay.
- **Enable prompt caching on the synthesis subagent to reduce the overhead of repeatedly transferring the same research findings.**: Prompt caching không loại chi phí orchestration và truyền ngữ cảnh.
- **Spawn the synthesis subagent with reduced context and have it request specific findings from the coordinator on-demand.**: Trao đổi lấy dần nguồn tạo thêm lượt cho việc đơn giản.

**Tham khảo:**

- [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**straightforward summarization requests, multiple granularities whenever, synthesis subagent[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q120 · single choice · — not answered

Production monitoring shows that follow-up queries like "summarize what we learned about market trends" consistently take 40+ seconds. Investigation reveals the coordinator spawns the synthesis subagent for each summarization request, passing 80K+ tokens of accumulated findings. The coordinator already has these findings in its context from orchestrating the research. What's the most effective way to improve response time for these follow-up summaries?

- **A.** Enable prompt caching on the synthesis subagent to reduce the overhead of repeatedly transferring the same research findings.
- **B.** Pre-generate and cache summaries at multiple granularities whenever new findings accumulate.
- ✅ **C.** Have the coordinator handle straightforward summarization requests directly using its existing context, reserving subagent spawning for complex analysis tasks.
- **D.** Spawn the synthesis subagent with reduced context and have it request specific findings from the coordinator on-demand.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Have the coordinator handle straightforward summarization requests directly using its existing context, reserving subagent spawning for complex analysis tasks.

Cho coordinator tóm tắt việc đơn giản từ dữ liệu đã có, chỉ gọi agent khác khi cần phân tích riêng. Nhờ đó bỏ khởi tạo và bàn giao 80 K token thừa.

#### Vì sao các phương án khác không phù hợp?

- **Enable prompt caching on the synthesis subagent to reduce the overhead of repeatedly transferring the same research findings.**: Prompt caching có thể giảm phí đầu vào lặp nhưng không bỏ bước ủy quyền và sinh thừa.
- **Spawn the synthesis subagent with reduced context and have it request specific findings from the coordinator on-demand.**: Xin dữ liệu theo nhu cầu thêm lượt phối hợp để lấy bằng chứng coordinator đã có.
- **Pre-generate and cache summaries at multiple granularities whenever new findings accumulate.**: Sinh sẵn nhiều mức tóm tắt tốn việc dự đoán và phức tạp khi kết quả thay đổi.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**straightforward summarization requests, synthesis subagent, multiple granularities whenever[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q121 · single choice · — not answered

Production monitoring shows the research phase takes longer than expected. Analysis reveals the coordinator invokes the web search subagent, then invokes the document analysis subagent and waits again. These tasks are independent—neither requires the other's output. What is the most effective way to run these subagents concurrently?

- ✅ **A.** Structure the coordinator to emit both Task tool calls (for web search and document analysis) in a single response message.
- **B.** Add detailed instructions to the coordinator's system prompt explaining the performance benefits of parallel execution at the same time.
- **C.** Switch both subagents to use a Haiku-tier model instead of Sonnet to reduce their individual execution time.
- **D.** Create an async orchestration layer outside the agent that spawns parallel threads, each running a separate coordinator.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Structure the coordinator to emit both Task tool calls (for web search and document analysis) in a single response message.

Hai nghiên cứu không phụ thuộc kết quả nhau, nên coordinator có thể yêu cầu cả hai trong cùng một response để runtime chạy đồng thời. Chỉ dẫn về song song cần dẫn tới nhiều lời gọi thực tế, không phải hai lượt chờ nối tiếp.

#### Vì sao các phương án khác không phù hợp?

- **Switch both subagents to use a Haiku-tier model instead of Sonnet to reduce their individual execution time.**: Model nhỏ hơn giảm thời gian riêng nhưng vẫn giữ phụ thuộc chờ tuần tự.
- **Create an async orchestration layer outside the agent that spawns parallel threads, each running a separate coordinator.**: Nhiều coordinator ngoài luồng thêm đồng bộ hóa khi đã có một coordinator đủ khả năng.
- **Add detailed instructions to the coordinator's system prompt explaining the performance benefits of parallel execution at the same time.**: Giải thích lợi ích không tự chuyển hai lời gọi tuần tự thành đồng thời.

**Cần xem lại:** Nguồn dùng tên Task; API/harness mới có thể dùng Agent. Kiểm tra tên tool theo phiên bản triển khai.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**document analysis, their individual execution, orchestration layer outside, Add detailed instructions[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q122 · single choice · — not answered

Production monitoring shows your search_catalog tool fails 12% of the time: 8% are network timeouts that succeed when immediately retried, while 4% are query syntax errors from malformed user-provided filters that never succeed regardless of retry attempts. Currently, both error types are returned to the agent identically, causing it to waste turns retrying syntax errors and telling users to "try again later" for timeouts. How should you modify the tool's error handling?

- **A.** Add few-shot examples to your system prompt demonstrating how to distinguish network errors from syntax errors and handle each case appropriately.
- **B.** Return all errors with a retryable boolean flag and error type details.
- **C.** Apply exponential backoff retry logic to all errors uniformly, returning a generic "service temporarily unavailable" message after max retries are exhausted.
- ✅ **D.** Implement automatic retry with backoff for network timeouts inside the tool; return syntax errors immediately with parameter validation details.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Implement automatic retry with backoff for network timeouts inside the tool; return syntax errors immediately with parameter validation details.

Retry timeout mạng có thể khôi phục ngay trong tool với backoff có giới hạn, còn lỗi cú pháp bộ lọc phải trả ngay chi tiết validation. Lỗi này cần sửa tham số, không phải đợi thêm.

#### Vì sao các phương án khác không phù hợp?

- **Apply exponential backoff retry logic to all errors uniformly, returning a generic "service temporarily unavailable" message after max retries are exhausted.**: Retry đồng loạt lãng phí lần thử với bộ lọc vẫn sai cú pháp.
- **Return all errors with a retryable boolean flag and error type details.**: Metadata retry hữu ích nhưng vẫn chuyển việc khôi phục timeout thông thường sang thêm lượt agent.
- **Add few-shot examples to your system prompt demonstrating how to distinguish network errors from syntax errors and handle each case appropriately.**: Hướng dẫn few-shot không suy ra đáng tin các lỗi khác nhau từ đầu ra chung giống hệt.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**network timeouts, service temporarily unavailable, retryable boolean flag, system prompt demonstrating[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q123 · single choice · — not answered

Production reviews reveal inconsistent handling of uncertainty in final reports. Sometimes conflicting subagent findings are synthesized into a single confident statement (losing nuance), while other times reports over-hedge with excessive qualifications (becoming unhelpful). When the web search agent returns "industry analysts estimate $50B market size (methodology varies)" and the document analysis agent returns "peer-reviewed study estimates $35B (±$7B, 95% CI)," the coordinator either picks one arbitrarily or produces vague statements like "the market may be $35B-$50B depending on factors." What systematic approach best addresses this?

- ✅ **A.** Instruct the synthesis agent to structure reports with explicit sections distinguishing well-established findings from contested ones, preserving original source characterizations and methodological context.
- **B.** Implement a confidence calibration layer that normalizes subagent uncertainty expressions to standardized probability scores (0.0-1.0), then weight-average findings by their calibrated confidence.
- **C.** Configure subagents to only report findings meeting a high-confidence threshold, filtering uncertain information before it reaches the coordinator.
- **D.** Add a verification subagent that cross-references findings across sources, only passing claims to synthesis that are corroborated by at least two independent sources.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Instruct the synthesis agent to structure reports with explicit sections distinguishing well-established findings from contested ones, preserving original source characterizations and methodological context.

Tách kết quả đã vững khỏi kết quả còn tranh luận, giữ phương pháp và bất định của từng nguồn. Cách này trình bày trung thực ước tính $50 B, $35 B mà không tự chế xác suất gộp hoặc xóa cơ sở khác nhau.

#### Vì sao các phương án khác không phù hợp?

- **Implement a confidence calibration layer that normalizes subagent uncertainty expressions to standardized probability scores (0.0-1.0), then weight-average findings by their calibrated confidence.**: Đổi các lưu ý khác bản chất thành trọng số confidence tạo khả năng so sánh không có cơ sở và trung bình gây hiểu nhầm.
- **Configure subagents to only report findings meeting a high-confidence threshold, filtering uncertain information before it reaches the coordinator.**: Chỉ giữ nhận định confidence cao loại bằng chứng tranh luận quan trọng thay vì giải thích.
- **Add a verification subagent that cross-references findings across sources, only passing claims to synthesis that are corroborated by at least two independent sources.**: Buộc hai nguồn đồng thuận có thể bỏ phát hiện đơn lẻ đáng tin và không giữ khác biệt phương pháp.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**sections distinguishing well-established, uncertainty, filtering uncertain information, cross-references findings across[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q124 · single choice · — not answered

The agent verifies customer identity through a multi-step process before resetting passwords. 

During testing, you notice that after the customer answers the third verification question, the agent asks them to provide their name again, as if the earlier exchange never happened. 

What's the most likely cause of this behavior?

- **A.** Claude's memory retention is limited to two conversational turns by default, requiring explicit configuration to extend it.
- **B.** The verification tool is clearing the agent's internal state after each successful validation step.
- **C.** The prompt lacks instructions telling Claude to remember information across multiple exchanges.
- ✅ **D.** The conversation history isn't being passed in subsequent API requests.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The conversation history isn't being passed in subsequent API requests.

API phải nhận lịch sử các lượt xác minh; thiếu các tin trước khiến model không biết khách đã đưa tên dù tool vừa xác minh câu thứ ba.

#### Vì sao các phương án khác không phù hợp?

- **The prompt lacks instructions telling Claude to remember information across multiple exchanges.**: Yêu cầu “nhớ” không thay thế dữ liệu lịch sử bị thiếu.
- **The verification tool is clearing the agent's internal state after each successful validation step.**: Đề không có bằng chứng tool xóa state sau xác minh.
- **Claude's memory retention is limited to two conversational turns by default, requiring explicit configuration to extend it.**: Không có mặc định chỉ nhớ hai lượt như lựa chọn nói.

**Tham khảo:**

- [Claude — How tool use works](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, instructions telling Claude, verification, requiring explicit configuration[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q125 · single choice · — not answered

The agent verifies customer identity through a multi-step process before resetting passwords. During testing, you notice that after the customer answers the third verification question, the agent asks them to provide their name again, as if the earlier exchange never happened. What's the most likely cause of this behavior?

- **A.** The verification tool is clearing the agent's internal state after each successful validation step.
- **B.** The prompt lacks instructions telling Claude to remember information across multiple exchanges.
- **C.** Claude's memory retention is limited to two conversational turns by default, requiring explicit configuration to extend it.
- ✅ **D.** The conversation history isn't being passed in subsequent API requests.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The conversation history isn't being passed in subsequent API requests.

Gửi hội thoại xác minh trước trong các lần gọi API không trạng thái tiếp theo. Nếu không, model không nhận tên đã cung cấp và có thể hỏi lại.

#### Vì sao các phương án khác không phù hợp?

- **Claude's memory retention is limited to two conversational turns by default, requiring explicit configuration to extend it.**: Messages API không có giới hạn trí nhớ mặc định hai lượt như mô tả.
- **The prompt lacks instructions telling Claude to remember information across multiple exchanges.**: Dặn ghi nhớ không thay được dữ kiện xác minh đã bị bỏ khỏi ngữ cảnh yêu cầu.
- **The verification tool is clearing the agent's internal state after each successful validation step.**: Tool tự xóa trạng thái là giả thuyết triển khai chưa có bằng chứng; cần xem messages đã gửi trước.

**Tham khảo:**

- [Create a Message](https://platform.claude.com/docs/en/api/messages/create)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, requiring explicit configuration, instructions telling Claude, verification[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q126 · single choice · — not answered

The coordinator agent has AgentDefinitions configured for all four specialized subagents, each with appropriate descriptions, prompts, and tool restrictions. During testing, you notice the coordinator correctly reasons about when to delegate—it generates messages like "I'll ask the web search agent to find sources on this topic"—but no subagent execution ever occurs. The coordinator then proceeds as if the delegation happened and continues with incomplete information. Logs show no errors. What is the most likely cause?

- **A.** The AgentDefinitions are configured correctly, but the coordinator's system prompt doesn't explicitly list the available subagent types, preventing the model from knowing they can be invoked.
- **B.** The coordinator's max_tokens setting is too low, causing the Task tool invocation to be truncated before the subagent type parameter can be specified.
- **C.** Subagent context isolation means task descriptions from the coordinator don't automatically reach subagents; you need to configure explicit context forwarding in ClaudeAgentOptions.
- ✅ **D.** The coordinator's allowedTools configuration doesn't include "Task", so while it can reason about delegation, it cannot invoke the tool required to spawn subagents.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The coordinator's allowedTools configuration doesn't include "Task", so while it can reason about delegation, it cannot invoke the tool required to spawn subagents.

Khóa nguồn chỉ ra thiếu năng lực ủy quyền: định nghĩa agent không tự chạy subagent nếu coordinator thiếu công cụ tạo. Tài liệu SDK hiện tại dùng Agent thay tên Task cũ.

#### Vì sao các phương án khác không phù hợp?

- **The coordinator's max_tokens setting is too low, causing the Task tool invocation to be truncated before the subagent type parameter can be specified.**: Cắt đầu ra cần bằng chứng từ stop reason hoặc giới hạn, không chỉ lời nói ủy quyền mà không chạy.
- **Subagent context isolation means task descriptions from the coordinator don't automatically reach subagents; you need to configure explicit context forwarding in ClaudeAgentOptions.**: Cách ly ngữ cảnh ảnh hưởng dữ liệu agent đã tạo thấy, không quyết định có thể gọi tạo hay không.
- **The AgentDefinitions are configured correctly, but the coordinator's system prompt doesn't explicitly list the available subagent types, preventing the model from knowing they can be invoked.**: Thiếu mô tả vai trò có thể giảm chọn đúng nhưng đề đã nêu các agent có mô tả.

**Cần xem lại:** Task là tên công cụ cũ; hướng dẫn SDK hiện tại dùng Agent và ngữ nghĩa quyền có thể khác. Cần duyệt theo phiên bản SDK đích.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**allowedTools configuration doesn, subagent type parameter, ClaudeAgentOptions, The AgentDefinitions[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q127 · single choice · — not answered

The coordinator provides detailed step-by-step instructions to the web search subagent, specifying exact search queries, source quality criteria (coverage breadth, source diversity), and content type classifications. 

The coordinator sometimes encounters challenges where instructions fail when the subagent encounters unexpected situations. 

What's the most effective way to improve subagent adaptability?

- **A.** Add explicit fallback directives to the detailed instructions: "if specified searches fail, attempt alternative queries before reporting failure."
- ✅ **B.** Specify research goals and quality criteria (coverage breadth, source diversity, content type) rather than procedural instructions, letting the subagent determine execution.
- **C.** Remove procedural detail entirely, delegating with simple goals like "research it thoroughly" and relying on the subagent's general capabilities.
- **D.** Implement a task classification step where the coordinator categorizes requests as "analytical" vs "exploratory" and uses different instruction sets for each category.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Specify research goals and quality criteria (coverage breadth, source diversity, content type) rather than procedural instructions, letting the subagent determine execution.

Giao mục tiêu và tiêu chí chất lượng cho phép subagent chọn query phù hợp khi gặp bằng chứng ngoài dự kiến mà vẫn có chuẩn nghiệm thu.

#### Vì sao các phương án khác không phù hợp?

- **Add explicit fallback directives to the detailed instructions: "if specified searches fail, attempt alternative queries before reporting failure."**: Thêm vài fallback vẫn buộc theo quy trình cứng chưa bao quát.
- **Implement a task classification step where the coordinator categorizes requests as "analytical" vs "exploratory" and uses different instruction sets for each category.**: Phân loại mới chưa sửa tính cứng của chỉ dẫn thực hiện.
- **Remove procedural detail entirely, delegating with simple goals like "research it thoroughly" and relying on the subagent's general capabilities.**: “Nghiên cứu kỹ” quá mơ hồ về chất lượng và phạm vi.

**Tham khảo:**

- [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**quality criteria, rather than procedural instructions, explicit fallback directives, coordinator categorizes requests, procedural detail entirely[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q128 · single choice · — not answered

The coordinator provides detailed step-by-step instructions to the web-search subagent, specifying exact search queries, source priorities, and date filters. Production monitoring reveals three issues: (1) the subagent reports “insufficient results” instead of trying alternative approaches when the specified searches fail, (2) research quality drops for emerging topics that do not match expected patterns, and (3) the subagent rarely surfaces valuable tangential sources. What is the most effective way to improve subagent adaptability?

- **A.** Add fallback directives requiring alternative query formulations whenever the specified searches produce fewer than a predetermined number of results.
- **B.** Classify each topic as either “well-defined” or “exploratory” and use a different instruction style for each category.
- ✅ **C.** Specify research objectives and quality criteria—such as coverage breadth, source diversity, and recency— rather than prescribing procedural steps, allowing the subagent to determine its search strategy.
- **D.** Remove procedural details entirely and delegate using simple goals such as “research this topic thoroughly,” relying on the subagent’s general capabilities.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Specify research objectives and quality criteria—such as coverage breadth, source diversity, and recency— rather than prescribing procedural steps, allowing the subagent to determine its search strategy.

Kết quả nghèo khi đường tìm kiếm cứng không phù hợp chủ đề cho thấy cần trao quyền chọn phương pháp. Mục tiêu cùng tiêu chí độ phủ, đa dạng và độ mới giữ chuẩn chất lượng nhưng cho phép subagent thử truy vấn hoặc nguồn khác.

#### Vì sao các phương án khác không phù hợp?

- **Remove procedural details entirely and delegate using simple goals such as “research this topic thoroughly,” relying on the subagent’s general capabilities.**: “Research thoroughly” bỏ cả chuẩn đánh giá nên khó biết khi nào đủ tốt.
- **Add fallback directives requiring alternative query formulations whenever the specified searches produce fewer than a predetermined number of results.**: Fallback theo số lượng chỉ vá ít kết quả, không giải quyết thiên lệch phương pháp cho chủ đề mới.
- **Classify each topic as either “well-defined” or “exploratory” and use a different instruction style for each category.**: Phân hai loại chủ đề vẫn áp giới hạn cứng và không trao tiêu chí thích nghi rộng.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**determine its search strategy, procedural details entirely, specified searches, different instruction style[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q129 · single choice · — not answered

The document analysis agent has a single analyze_document tool that takes a document and a free-text instruction parameter. During evaluation, requests like "extract the key financial metrics" often return narrative summaries, while "summarize the methodology" sometimes returns raw data tables. The synthesis agent reports that 35% of analysis results require re-requests with clarified instructions. What's the most effective way to improve reliability?

- **A.** Enhance the tool description with detailed examples showing how different instruction phrasings should map to different output formats
- ✅ **B.** Split the generic tool into purpose-specific tools - extract_data_points, summarize_content, verify_claim_against_source - each with defined input/output contracts
- **C.** Keep the single tool but add an analysis_type enum parameter requiring explicit selection between extraction, summarization, and verification modes
- **D.** Have the coordinator pre-classify each analysis request before passing instructions to the document analysis agent

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Split the generic tool into purpose-specific tools - extract_data_points, summarize_content, verify_claim_against_source - each with defined input/output contracts

Tách trích xuất, tóm tắt, xác minh nhận định thành tool theo mục đích với hợp đồng đầu vào/ra rõ. Thao tác và dạng kết quả được thể hiện trực tiếp thay vì dựa chỉ dẫn văn bản mơ hồ.

#### Vì sao các phương án khác không phù hợp?

- **Enhance the tool description with detailed examples showing how different instruction phrasings should map to different output formats**: Thêm ví dụ diễn đạt có thể giúp nhưng vẫn giữ bộ chọn thao tác tổng quát mơ hồ.
- **Keep the single tool but add an analysis_type enum parameter requiring explicit selection between extraction, summarization, and verification modes**: Enum analysis_type là cách thay thế được, nhưng hợp đồng riêng biểu đạt đầu vào/ra bắt buộc khác nhau rõ hơn.
- **Have the coordinator pre-classify each analysis request before passing instructions to the document analysis agent**: Phân loại trước chuyển việc diễn giải sang bước khác mà chưa sửa hợp đồng kết quả không rõ.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**into purpose-specific tools, different instruction phrasings, analysis_type enum parameter, document analysis agent[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q130 · single choice · — not answered

The extraction pipeline receives documents of varying types—some are invoices, others are contracts, and some are receipts. You've defined separate extraction tools, each with its own schema tailored to the document type. During testing, you observe that with tool_choice: "auto", Claude sometimes returns conversational text instead of calling an extraction tool, causing downstream parsing failures. You need guaranteed structured output without knowing the document type in advance. What's the most effective approach?

- ✅ **A.** Set tool_choice: "any" with all extraction tools defined.
- **B.** Add a preliminary classification call, then make a second call with tool_choice forced to the identified extraction tool.
- **C.** Consolidate all document types into a single unified-schema extraction tool and force that tool.
- **D.** Keep tool_choice: "auto" with system prompt instructions requiring tool use.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Set tool_choice: "any" with all extraction tools defined.

Ở model hỗ trợ ép tool, any bắt buộc gọi công cụ trích xuất nhưng để Claude chọn loại tài liệu. Kết hợp schema strict nếu cần bảo đảm dữ liệu hợp schema.

#### Vì sao các phương án khác không phù hợp?

- **Consolidate all document types into a single unified-schema extraction tool and force that tool.**: Schema gộp bỏ hợp đồng riêng hữu ích theo loại và có thể thêm trường không liên quan.
- **Keep tool_choice: "auto" with system prompt instructions requiring tool use.**: Auto cho phép chỉ trả văn bản dù system prompt yêu cầu trích xuất.
- **Add a preliminary classification call, then make a second call with tool_choice forced to the identified extraction tool.**: Phân loại rồi ép trích xuất có thể đúng nhưng thêm một lượt model không cần thiết.

**Cần xem lại:** any không được mọi model/cấu hình thinking hiện tại hỗ trợ; ép tool đơn thuần cũng chưa bảo đảm tham số hợp schema nếu không có strict.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**extraction tools, single unified-schema extraction, prompt instructions requiring, preliminary classification call[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q131 · single choice · — not answered

The synthesis agent completes its initial pass but flags that three key research questions remain unanswered because the web-search and document-analysis agents did not find relevant information on those specific subtopics. The coordinator currently proceeds directly to report generation, producing reports with incomplete coverage. What change would most effectively improve research completeness?

- ✅ **A.** Have the coordinator evaluate the synthesis output for gaps, then redelegate targeted queries to the web- search and document-analysis agents before invoking synthesis again.
- **B.** Give the synthesis agent direct access to web-search tools so it can autonomously fill knowledge gaps without returning control to the coordinator.
- **C.** Have the report-generation agent identify unanswered research questions so users understand the limitations of the final output.
- **D.** Increase the initial breadth of queries sent to the web-search and document-analysis agents to reduce the probability of missing relevant information.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Have the coordinator evaluate the synthesis output for gaps, then redelegate targeted queries to the web- search and document-analysis agents before invoking synthesis again.

Synthesis đã nêu chính xác ba khoảng trống nhưng coordinator vẫn đi tiếp, nên thiếu vòng phản hồi. Dùng khoảng trống để giao lại truy vấn có mục tiêu rồi synthesis lại biến phát hiện thiếu thành hành động trước khi tạo báo cáo.

#### Vì sao các phương án khác không phù hợp?

- **Have the report-generation agent identify unanswered research questions so users understand the limitations of the final output.**: Ghi hạn chế giúp minh bạch nhưng không cải thiện độ đầy đủ của nghiên cứu.
- **Increase the initial breadth of queries sent to the web-search and document-analysis agents to reduce the probability of missing relevant information.**: Tìm rộng hơn ban đầu không sử dụng thông tin khoảng trống vừa phát hiện.
- **Give the synthesis agent direct access to web-search tools so it can autonomously fill knowledge gaps without returning control to the coordinator.**: Trao search trực tiếp cho synthesis đổi trách nhiệm mà không tạo vòng điều phối được yêu cầu.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**document-analysis agents, report-generation agent identify, autonomously fill knowledge[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q132 · single choice · — not answered

The synthesis agent receives summarized findings from the web search and document analysis agents, then passes a consolidated summary to the report generator. During testing, you discover the generated reports make factual claims without proper citations—the report generator cannot attribute statements to their original sources because that metadata was lost during the summarization steps. What's the most effective approach to ensure proper source attribution in the final reports?

- **A.** Skip summarization and pass full raw outputs from web search and document analysis directly to the report generator.
- **B.** Have the report generator query the web search agent to re-locate sources for claims in the final report.
- ✅ **C.** Have each agent output structured data separating content summaries from source metadata (URLs, document names, page numbers).
- **D.** Instruct the synthesis agent to embed source references inline within its summary text using a consistent citation format.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Have each agent output structured data separating content summaries from source metadata (URLs, document names, page numbers).

Giữ tóm tắt và metadata nguồn trong các trường cấu trúc riêng ở mỗi bước. URL, tên tài liệu, số trang đi cùng nội dung qua tổng hợp thay vì mất khi nén văn xuôi.

#### Vì sao các phương án khác không phù hợp?

- **Have the report generator query the web search agent to re-locate sources for claims in the final report.**: Tìm nguồn lại sau viết có thể thấy tài liệu tương tự nhưng không khôi phục chắc chắn bằng chứng gốc.
- **Skip summarization and pass full raw outputs from web search and document analysis directly to the report generator.**: Gửi toàn dữ liệu thô giữ tài liệu với phí token lớn và vẫn thiếu hợp đồng xuất xứ rõ.
- **Instruct the synthesis agent to embed source references inline within its summary text using a consistent citation format.**: Trích dẫn nội dòng nhất quán có ích nhưng biến đổi văn xuôi có thể tách chúng; trường cấu trúc dễ kiểm tra và hợp nhất hơn.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**URLs, report generator query, document analysis, consistent citation format[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q133 · single choice · — not answered

The system needs to extract candidate information (name, contact details, skills, work experience, education) from uploaded resumes. The extracted data must strictly conform to a predefined JSON schema, as missing required fields or incorrect data types will cause downstream validation failures. What is the most reliable approach to ensure Claude's output consistently matches the schema?

- **A.** Include detailed JSON formatting instructions and a template example in the system prompt, asking Claude to output only valid JSON.
- ✅ **B.** Define a tool with an input schema matching your required JSON structure and extract the data from Claude's tool_use response.
- **C.** Make two separate API calls—first extracting information as text, then asking Claude to format that text as JSON.
- **D.** Parse Claude's text response with regex patterns to extract JSON objects, using retry logic for malformed responses.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Define a tool with an input schema matching your required JSON structure and extract the data from Claude's tool_use response.

Cụm “strictly conform” yêu cầu cấu trúc kiểm tra được: schema của công cụ mô tả trường và kiểu, còn tool_use cung cấp dữ liệu để chương trình đọc. Trong triển khai cần bật strict tool use hoặc structured outputs và kiểm tra dữ liệu; khai báo schema thường không tự bảo đảm tuyệt đối.

#### Vì sao các phương án khác không phù hợp?

- **Include detailed JSON formatting instructions and a template example in the system prompt, asking Claude to output only valid JSON.**: Yêu cầu JSON bằng lời có thể bị vi phạm dù có ví dụ.
- **Parse Claude's text response with regex patterns to extract JSON objects, using retry logic for malformed responses.**: Regex sửa cách đọc văn bản chứ không ràng buộc kiểu và trường.
- **Make two separate API calls—first extracting information as text, then asking Claude to format that text as JSON.**: Hai lần gọi vẫn có thể tạo JSON sai và thêm chi phí.

**Cần xem lại:** Nguồn không nói strict:true; không hiểu schema tool thông thường là bảo đảm cứng.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**JSON, Parse Claude, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q134 · single choice · — not answered

The system processes product reviews using tool use with a defined schema: rating (integer 1-5), pros (string array), cons (string array), and overall_sentiment (enum: positive, negative, mixed). Testing reveals two issues with brief or ambiguous reviews (~20% of the dataset): (1) for reviews like "Great product!", Claude fabricates specific pros and cons rather than indicating this information isn't explicitly stated, and (2) for sarcastic reviews like "Well that was... interesting", Claude picks sentiment arbitrarily since there's no option for ambiguous cases. What schema modification best addresses both issues?

- **A.** Make pros and cons optional fields, and add "neutral" and "unclear" to the sentiment enum.
- **B.** Add an extraction_confidence field (0.0-1.0) for each value, and filter outputs where any confidence falls below a threshold.
- **C.** Allow null values for pros/cons, and add "unclear" to the sentiment enum.
- ✅ **D.** Allow empty arrays for pros/cons as valid output, and add "unclear" to the sentiment enum.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Allow empty arrays for pros/cons as valid output, and add "unclear" to the sentiment enum.

Cho mảng pros/cons rỗng khi thiếu chi tiết rõ, thêm sentiment unclear cho ngôn ngữ mơ hồ. Hai dạng thiếu có biểu diễn schema trung thực mà không bịa đặc điểm hay chọn cảm xúc tùy tiện.

#### Vì sao các phương án khác không phù hợp?

- **Add an extraction_confidence field (0.0-1.0) for each value, and filter outputs where any confidence falls below a threshold.**: Điểm confidence chỉ gián tiếp báo bất định và không tạo biểu diễn hợp lệ cho thiếu bằng chứng.
- **Allow null values for pros/cons, and add "unclear" to the sentiment enum.**: Mảng nullable cũng biểu đạt thiếu nếu downstream chấp nhận; mảng rỗng giữ kiểu mảng hiện tại đơn giản hơn.
- **Make pros and cons optional fields, and add "neutral" and "unclear" to the sentiment enum.**: Trường tùy chọn và neutral thêm trạng thái; trung tính không tương đương mỉa mai khó xác định.

**Cần xem lại:** Cho null kèm sentiment unclear cũng xử lý hai vấn đề nếu downstream tương thích; tính duy nhất của khóa dựa vào ưu tiên giữ kiểu mảng ổn định.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Allow empty arrays, sentiment, extraction_confidence field[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q135 · single choice · — not answered

The system routes documents with extraction confidence below 85% to human review. A quarterly audit reveals that 12% of high-confidence extractions (>85%) also contain errors—cases where the model finds plausible-but- incorrect values. Error sources vary: comparison tables showing competitor specs, appendices referencing different product variants, and ambiguous phrasing the model misinterprets. You need a sustainable strategy to catch these high-confidence errors and measure whether improvements reduce the error rate over time. What approach is most effective?

- **A.** Add a verification pass that re-extracts from each high-confidence document, flagging cases where the two extraction attempts produce different results.
- ✅ **B.** Implement stratified random sampling reviewing a fixed percentage of high-confidence extractions weekly, enabling error rate measurement and novel pattern detection.
- **C.** Lower the confidence threshold from 85% to 70%, routing a larger volume of extractions to human review.
- **D.** Implement heuristic rules that flag documents containing comparison tables or appendices for review regardless of confidence score.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Implement stratified random sampling reviewing a fixed percentage of high-confidence extractions weekly, enabling error rate measurement and novel pattern detection.

Duyệt mẫu ngẫu nhiên phân tầng cố định trong nhóm confidence cao mỗi tuần. Cách này ước lượng lỗi ẩn theo thời gian và phát hiện dạng lỗi mới ngoài bảng hay phụ lục đã biết.

#### Vì sao các phương án khác không phù hợp?

- **Implement heuristic rules that flag documents containing comparison tables or appendices for review regardless of confidence score.**: Heuristic bao phủ bố cục đã biết nhưng bỏ lỗi tương lai từ nguồn hoặc cách diễn đạt khác.
- **Add a verification pass that re-extracts from each high-confidence document, flagging cases where the two extraction attempts produce different results.**: Hai lần trích đồng ý có thể cùng sai hệ thống; bất đồng không phải ước lượng tỷ lệ lỗi không chệch.
- **Lower the confidence threshold from 85% to 70%, routing a larger volume of extractions to human review.**: Hạ ngưỡng xuống 70% làm ít kết quả rơi dưới ngưỡng duyệt hơn, không nhiều hơn, và vẫn bỏ lỗi tự tin.

**Tham khảo:**

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Implement stratified random sampling, high-confidence extractions, documents containing comparison, extraction attempts produce, confidence threshold[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q136 · single choice · — not answered

The web search agent has gathered several relevant sources for a research topic. The document analysis agent now needs to examine these sources. How does information flow between these two specialized subagents?

- ✅ **A.** "The coordinator agent receives the web search agent's output and includes relevant findings in the prompt when invoking the document analysis agent.
- **B.** The agents communicate through an event-driven message queue, with the document analysis agent subscribing to web search completion events.
- **C.** The web search agent directly invokes the document analysis agent, using the discovered sources as parameters.
- **D.** Both agents access a shared memory store where the web search agent writes findings and the document analysis agent reads them.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** "The coordinator agent receives the web search agent's output and includes relevant findings in the prompt when invoking the document analysis agent.

Coordinator nhận kết quả tìm kiếm rồi đưa phần cần thiết vào lần gọi phân tích tài liệu. Đây là bàn giao rõ ràng theo mô hình trung tâm–nhánh, không dựa vào lịch sử tự chia sẻ.

#### Vì sao các phương án khác không phù hợp?

- **The agents communicate through an event-driven message queue, with the document analysis agent subscribing to web search completion events.**: Hàng đợi sự kiện là kiến trúc khác, không phải đường bàn giao qua coordinator đang xét.
- **The web search agent directly invokes the document analysis agent, using the discovered sources as parameters.**: Worker tìm kiếm tự gọi worker phân tích sẽ chuyển quyền điều phối khỏi coordinator.
- **Both agents access a shared memory store where the web search agent writes findings and the document analysis agent reads them.**: Kho chung cần cấu hình rõ thao tác ghi, đọc và tham chiếu; bản thân kho không tạo luồng dữ liệu tự động.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**coordinator agent receives, document analysis agent[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q137 · single choice · — not answered

To keep the main agent's context clean while investigating a complex authentication flow, which architectural pattern is highly recommended?

- ✅ **A.** Spawn a subagent to isolate the verbose exploration output, returning only a focused summary to the main agent.
- **B.** Use the fork_session command to duplicate the main agent permanently.
- **C.** Apply progressive summarization to the main conversation history every 2 turns.
- **D.** Use the Message Batches API to process the exploration synchronously.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Spawn a subagent to isolate the verbose exploration output, returning only a focused summary to the main agent.

Nội dung được khóa nguồn chọn: Spawn a subagent to isolate the verbose exploration output, returning only a focused summary to the main agent.. Keep main context clean (giữ ngữ cảnh chính gọn) hướng tới subagent điều tra trong cửa sổ riêng rồi trả phát hiện tập trung. Agent chính nhận các kết luận cần quyết định thay vì toàn bộ log tìm kiếm authentication.

#### Vì sao các phương án khác không phù hợp?

- **Use the Message Batches API to process the exploration synchronously.**: Use the Message Batches API to process the exploration synchronously. — Message Batches xử lý bất đồng bộ; nó không phải cơ chế điều tra đồng bộ và tách ngữ cảnh tương tác.
- **Apply progressive summarization to the main conversation history every 2 turns.**: Apply progressive summarization to the main conversation history every 2 turns. — Nén mỗi hai lượt có thể bỏ chi tiết quan trọng và vẫn đưa log khám phá vào phiên chính trước khi nén.
- **Use the fork_session command to duplicate the main agent permanently.**: Use the fork_session command to duplicate the main agent permanently. — Fork có thể hỗ trợ thử hướng khác nhưng không tự giải quyết việc trả một bản tổng hợp gọn về phiên chính; “permanently” không phải yêu cầu.

**Tham khảo:**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**verbose exploration output, authentication, Message Batches API, Message Batches, Apply progressive summarization, main agent permanently[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q138 · single choice · — not answered

To optimize a CI/CD pipeline, your manager wants to use the Message Batches API to reduce costs by 50%. The pipeline includes a real-time, blocking pre-merge code review, and a separate nightly technical debt audit. How should you apply the Batch API?

- **A.** Switch both to the Batch API, but implement a timeout fallback that switches to synchronous calls if the batch exceeds 5 minutes.
- **B.** Use the Batch API for both workflows to maximize cost savings, utilizing status polling for the pre-merge check.
- ✅ **C.** Use the Batch API strictly for the nightly technical debt audit, and retain synchronous real-time calls for the blocking pre-merge review.
- **D.** Use synchronous API calls for both workflows, as the Batch API does not support structured JSON schema outputs.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use the Batch API strictly for the nightly technical debt audit, and retain synchronous real-time calls for the blocking pre-merge review.

Review chặn merge cần phản hồi nhanh nên giữ API đồng bộ. Audit ban đêm chờ được nên phù hợp batch để tiết kiệm; schema đầu ra không phải lý do loại batch, còn polling không biến batch thành realtime.

#### Vì sao các phương án khác không phù hợp?

- **Use the Batch API for both workflows to maximize cost savings, utilizing status polling for the pre-merge check.**: Polling chỉ xem trạng thái, không bảo đảm batch xong kịp bước chặn merge.
- **Use synchronous API calls for both workflows, as the Batch API does not support structured JSON schema outputs.**: Batch có thể dùng structured outputs, nên lý do loại cả hai là sai.
- **Switch both to the Batch API, but implement a timeout fallback that switches to synchronous calls if the batch exceeds 5 minutes.**: Fallback năm phút thêm chờ và có thể chạy trùng thay vì định tuyến đúng ngay đầu.

**Tham khảo:**

- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Batch API, API, JSON[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q139 · single choice · — not answered

To optimize a human-in-the-loop workflow with limited reviewer capacity, how should you determine which documents require manual review?

- **A.** Rely on the model's self-reported conversational confidence score in the output.
- ✅ **B.** Have models output field-level confidence scores and calibrate review thresholds using labeled validation sets.
- **C.** Route documents randomly based on a flat 10% sample rate.
- **D.** Escalate any document that exceeds 5 pages in length.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Have models output field-level confidence scores and calibrate review thresholds using labeled validation sets.

Nội dung được khóa nguồn chọn: Have models output field-level confidence scores and calibrate review thresholds using labeled validation sets.. Từ khóa là limited reviewer capacity (năng lực duyệt giới hạn). Điểm theo từng trường chỉ hữu ích khi đối chiếu với dữ liệu đã gán nhãn để biết ngưỡng nào thực sự tập trung được lỗi; không coi điểm tự báo là xác suất đúng đã được chứng minh.

#### Vì sao các phương án khác không phù hợp?

- **Rely on the model's self-reported conversational confidence score in the output.**: Rely on the model's self-reported conversational confidence score in the output. — Điểm tự báo ở mức hội thoại không chỉ ra trường nào sai và chưa được hiệu chuẩn.
- **Escalate any document that exceeds 5 pages in length.**: Escalate any document that exceeds 5 pages in length. — Độ dài năm trang không chứng minh nguy cơ lỗi; tài liệu ngắn cũng có thể mâu thuẫn.
- **Route documents randomly based on a flat 10% sample rate.**: Route documents randomly based on a flat 10% sample rate. — Lấy mẫu ngẫu nhiên hữu ích để giám sát nhưng không ưu tiên các bản có nguy cơ sai cao nhất.

**Tham khảo:**

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**output field-level confidence, limited reviewer capacity, self-reported conversational confidence, Escalate any document, Route documents randomly[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q140 · single choice · — not answered

Today she wants to continue that specific investigation. She's worked on three other codebases since then and knows the session was dive". How should she resume?

- **A.** Start fresh and re-read the same files
- ✅ **B.** Use --resume auth-deep-dive to load that specific session by name
- **C.** Use --session-id with the UUID from yesterday's session transcript file
- **D.** Use --continue to pick up where the most recent conversation left off

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use --resume auth-deep-dive to load that specific session by name

Dùng --resume với phiên tên auth-deep-dive để chọn đúng cuộc điều tra thay vì hội thoại mới nhất. Resume theo tên giữ liên tục dù đã làm việc khác xen vào.

#### Vì sao các phương án khác không phù hợp?

- **Start fresh and re-read the same files**: Bắt đầu mới mất trạng thái điều tra trước và lặp lại khám phá đã làm.
- **Use --continue to pick up where the most recent conversation left off**: Continue nhắm phiên gần nhất trong thư mục hiện tại, có thể không phải cuộc điều tra có tên.
- **Use --session-id with the UUID from yesterday's session transcript file**: Cờ session-id định danh phiên nhưng không phải cách thay --resume được tài liệu nêu để nạp transcript.

**Cần xem lại:** Đề mất nhân vật, việc trước và tên phiên đầy đủ; auth-deep-dive chỉ còn trong lựa chọn. Cần khôi phục bối cảnh nguồn.

**Tham khảo:**

- [CLI reference](https://code.claude.com/docs/en/cli-reference)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**resume auth-deep-dive, Start fresh, continue, UUID[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q141 · single choice · — not answered

Users frequently refine their search criteria mid-conversation. You notice a pattern: when users say things like "Actually, let's raise the budget to $650K" or "I'd prefer a condo now instead of a house," the assistant sometimes continues referencing the original preferences in later responses—even though the updates are clearly present in the conversation history. Context usage is only at 35% capacity. Which solution most reliably ensures the model uses the current preferences?

- ✅ **A.** Maintain a structured state object with current preferences, update it on changes, and include it in each request.
- **B.** Include few-shot examples showing the assistant correctly acknowledging and applying preference changes in responses.
- **C.** Add system prompt instructions emphasizing that the model should always prioritize the most recently stated preferences over earlier ones.
- **D.** Implement conversation pruning to remove turns containing outdated preferences, ensuring only current ones remain in context.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Maintain a structured state object with current preferences, update it on changes, and include it in each request.

Giữ đối tượng sở thích hiện tại có thẩm quyền và cập nhật khi user đổi ngân sách hay loại nhà. Gửi trạng thái gọn mỗi lượt để lời cũ không cạnh tranh như còn hiệu lực.

#### Vì sao các phương án khác không phù hợp?

- **Implement conversation pruning to remove turns containing outdated preferences, ensuring only current ones remain in context.**: Xóa lượt cũ có thể mất lý do hữu ích và vẫn cần hiểu đúng cập nhật.
- **Include few-shot examples showing the assistant correctly acknowledging and applying preference changes in responses.**: Ví dụ ghi nhận thay đổi không tạo giá trị hiện hành có thẩm quyền cho từng sở thích.
- **Add system prompt instructions emphasizing that the model should always prioritize the most recently stated preferences over earlier ones.**: Dặn ưu tiên mới nhất có ích nhưng vẫn buộc model tự hòa giải giá trị xung đột mỗi lượt.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Create a Message](https://platform.claude.com/docs/en/api/messages/create)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**structured state object, current preferences, containing outdated preferences, assistant correctly acknowledging, prompt instructions emphasizing[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q142 · single choice · — not answered

Users frequently send ambiguous requests like "book a venue for the party" without specifying date, guest count, or budget. Your evaluation shows the assistant asks an average of 4.2 clarifying questions before taking any action, causing 35% of users to abandon mid-conversation. However, when you reduce questions, users sometimes receive recommendations that don't match their preferences. What's the most effective approach to improve this trade-off?

- **A.** Configure the assistant to proceed with reasonable defaults (medium-sized venue, next weekend, moderate budget) without explicitly stating these assumptions, allowing users to provide corrections if results don't match expectations.
- **B.** Implement a structured intake form that collects all required parameters (date, guest count, budget, venue type) upfront before the assistant begins providing any recommendations.
- ✅ **C.** Configure the assistant to consolidate all clarifying questions into a single compound question (e.g., "What date, guest count, and budget are you considering?") to reduce the total number of conversational turns.
- **D.** Instruct the assistant to state explicit assumptions based on conversation history, proceed with recommendations while inviting corrections, and reserve clarifying questions only for irreversible actions like confirming bookings.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Configure the assistant to consolidate all clarifying questions into a single compound question (e.g., "What date, guest count, and budget are you considering?") to reduce the total number of conversational turns.

Khóa nguồn giữ lại chọn một câu ghép lấy ngày, số khách và ngân sách trong một lượt, giảm hỏi qua lại mà vẫn có ràng buộc liên quan. Đây là cách tăng hiệu quả hợp lý nhưng bản trùng gốc chọn chiến lược khác.

#### Vì sao các phương án khác không phù hợp?

- **Instruct the assistant to state explicit assumptions based on conversation history, proceed with recommendations while inviting corrections, and reserve clarifying questions only for irreversible actions like confirming bookings.**: Nêu giả định và đề xuất có thể đổi cũng giảm ma sát; “chỉ hỏi khi không đảo được” quá tuyệt đối nếu thiếu ràng buộc quyết định độ phù hợp.
- **Configure the assistant to proceed with reasonable defaults (medium-sized venue, next weekend, moderate budget) without explicitly stating these assumptions, allowing users to provide corrections if results don't match expectations.**: Mặc định không công bố khiến người dùng không biết vì sao đề xuất không phù hợp.
- **Implement a structured intake form that collects all required parameters (date, guest count, budget, venue type) upfront before the assistant begins providing any recommendations.**: Biểu mẫu đầu vào lấy được ràng buộc nhưng vẫn có thể tạo gánh nặng ban đầu trước khi có giá trị.

**Cần xem lại:** Câu gốc trùng 51/58 chọn nêu giả định và chỉ hỏi rõ cho hành động không đảo được, còn câu giữ 67 chọn gom câu hỏi. Giữ khóa 67 nhưng phải xử lý mâu thuẫn nguồn trước xuất bản.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**consolidate all clarifying, clarifying questions, provide corrections if, providing any recommendations[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q143 · single choice · — not answered

Users report that during extended conversations, the AI loses track of specific topics, examples, and preferences they mentioned earlier in the session. Your current implementation uses a sliding window that keeps only the most recent 25 message pairs to stay within context limits. What's the most effective approach to maintain awareness of earlier conversation content while managing context size?

- **A.** Add a separate API call each turn to summarize messages being dropped, prepending this running summary to the conversation.
- **B.** Increase the window size to 50 message pairs to retain more conversation history before truncation.
- ✅ **C.** Replace the sliding window with a hybrid approach: summarize older messages while keeping recent messages verbatim.
- **D.** Implement vector similarity search over the full conversation history, retrieving relevant past messages for each user query.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Replace the sliding window with a hybrid approach: summarize older messages while keeping recent messages verbatim.

Dùng tóm tắt gọn cho tin cũ và giữ nguyên trao đổi gần. Chủ đề trước không bị cắt mất, tương tác hiện tại vẫn giữ chi tiết. Tóm tắt chạy của tin sắp bỏ chính là một cách triển khai chiến lược này.

#### Vì sao các phương án khác không phù hợp?

- **Implement vector similarity search over the full conversation history, retrieving relevant past messages for each user query.**: Truy xuất vector giúp nhớ chi tiết nhưng có thể bỏ liên hệ hội thoại mà bản tóm tắt thường trực giữ lại.
- **Increase the window size to 50 message pairs to retain more conversation history before truncation.**: Tăng gấp đôi cửa sổ chỉ trì hoãn lần cắt tiếp theo, không giữ nội dung vượt ranh giới.
- **Add a separate API call each turn to summarize messages being dropped, prepending this running summary to the conversation.**: Tóm tắt tin bị bỏ tương thích cách kết hợp được chọn; lượt gọi thêm là chi phí triển khai, không phải sai khái niệm.

**Cần xem lại:** Lựa chọn tóm tắt chạy chồng lấn với chiến lược kết hợp được khóa. Đề chưa làm chúng loại trừ nhau.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**sliding window, Implement vector similarity, conversation history before, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q144 · single choice · — not answered

Users report that during extended conversations, the AI loses track of specific topics, examples, and preferences they mentioned earlier in the session. 

Your current implementation uses a sliding window that keeps only the most recent 25 message pairs to stay within context limits. 

What's the most effective approach to maintain awareness of earlier conversation content while managing context size?

- **A.** Increase the window size to 50 message pairs to retain more conversation history before truncation.
- **B.** Implement vector similarity search over the full conversation history, retrieving relevant past messages for each user query.
- **C.** Add a separate API call each turn to summarize messages being dropped, prepending this running summary to the conversation.
- ✅ **D.** Replace the sliding window with a hybrid approach: summarize older messages while keeping recent messages verbatim.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Replace the sliding window with a hybrid approach: summarize older messages while keeping recent messages verbatim.

Tóm tắt lượt cũ và giữ nguyên lượt gần đây giúp bảo toàn chủ đề, sở thích trong cửa sổ ngữ cảnh có giới hạn. Bản tóm tắt phải giữ ví dụ và quyết định quan trọng; nếu không chính nén ngữ cảnh cũng có thể làm mất chi tiết.

#### Vì sao các phương án khác không phù hợp?

- **Implement vector similarity search over the full conversation history, retrieving relevant past messages for each user query.**: Truy xuất tương tự có thể tìm lại tin nhắn cũ cụ thể, nhưng bỏ sót truy xuất có thể làm mất sở thích bền vững hoặc bối cảnh cần qua nhiều lượt.
- **Increase the window size to 50 message pairs to retain more conversation history before truncation.**: Cửa sổ cố định lớn hơn chỉ trì hoãn xóa và tăng kích thước ngữ cảnh, không giữ nội dung khi đã rơi ngoài cửa sổ.
- **Add a separate API call each turn to summarize messages being dropped, prepending this running summary to the conversation.**: Tóm tắt lũy tiến các tin bị bỏ rồi đặt trước tin gần đây được giữ cũng là triển khai cụ thể của cách lai được chọn; lệnh gọi bổ sung là chi phí, không chứng minh giải pháp sai.

**Ghi chú review:** Phương án tóm tắt lũy tiến về cơ bản triển khai thiết kế lai trong đáp án; đề không đưa tiêu chí loại duy nhất phương án này.

**Tham khảo:**

- [Context compaction](%5C%22https%3A//www.anthropic.com/research/effective-context-engineering-for-ai-agents%5C%22)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**sliding window, Implement vector similarity, conversation history before, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q145 · single choice · — not answered

Users report that final reports sometimes lack depth on specific subtopics. Investigation shows that the document- analysis agent frequently identifies evidence gaps—for example, noting that “the retrieved sources discuss API authentication but lack details about token-refresh patterns.” Under the current strict pipeline, this insight is not actionable because searching has already finished. What is the most effective architectural change?

- **A.** Have the coordinator look for general gap indicators in the analysis output and run additional searches without repeating the analysis stage.
- ✅ **B.** Require the analysis agent to return specific evidence gaps to the coordinator, which launches targeted searches and invokes analysis again until the defined coverage criteria are satisfied
- **C.** Have the synthesis agent assign confidence scores to each report section and flag insufficiently supported sections for manual review.
- **D.** Add a research-planning agent before the initial search phase to decompose every topic into detailed subquestions.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Require the analysis agent to return specific evidence gaps to the coordinator, which launches targeted searches and invokes analysis again until the defined coverage criteria are satisfied

Phân tích phát hiện thiếu token-refresh sau khi search đã kết thúc, nên pipeline tuyến tính không phản ứng được. Trả gap cụ thể cho coordinator để tìm thêm rồi phân tích lại tạo vòng lặp theo tiêu chí độ phủ, không chỉ bổ sung nguồn mà chưa kiểm tra.

#### Vì sao các phương án khác không phù hợp?

- **Add a research-planning agent before the initial search phase to decompose every topic into detailed subquestions.**: Lập kế hoạch ban đầu không thể dự báo mọi khoảng trống chỉ thấy khi đọc tài liệu.
- **Have the synthesis agent assign confidence scores to each report section and flag insufficiently supported sections for manual review.**: Chấm điểm rồi giao người duyệt không tự tìm dữ kiện còn thiếu.
- **Have the coordinator look for general gap indicators in the analysis output and run additional searches without repeating the analysis stage.**: Tìm thêm mà không phân tích lại chưa chứng minh khoảng trống được lấp.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**analysis agent, return specific evidence gaps, research-planning agent before, insufficiently supported sections, run additional searches[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q146 · single choice · — not answered

Users report that responses feel repetitive across turns—each message begins with phrases like "Certainly!" or "I'd be happy to help!" even deep into conversations. You want responses to feel more natural, without these repetitive openers. What's the most effective approach?

- **A.** Lower the temperature parameter to make response openings more deterministic and less variable
- ✅ **B.** Append a partial assistant message with a direct response opening that the model will continue from
- **C.** Implement post-processing to detect and strip common greeting phrases from response beginnings
- **D.** Add system prompt instructions specifying phrases to avoid, such as "Never begin responses with 'Certainly' or similar affirmations"

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Append a partial assistant message with a direct response opening that the model will continue from

Ở model hỗ trợ assistant prefill, đoạn mở đầu trực tiếp ràng buộc phần tiếp nối vượt qua lời chào lặp. Đây là kỹ thuật API có điều kiện, không phải luôn tốt hơn hướng dẫn phong cách rõ trong system.

#### Vì sao các phương án khác không phù hợp?

- **Implement post-processing to detect and strip common greeting phrases from response beginnings**: Cắt cụm từ sau sinh có thể làm hỏng câu hợp lý và không sửa phong cách sinh.
- **Add system prompt instructions specifying phrases to avoid, such as "Never begin responses with 'Certainly' or similar affirmations"**: Hướng dẫn system tránh mở đầu lặp là cách hợp lệ, hỗ trợ rộng hơn; đề chưa loại được.
- **Lower the temperature parameter to make response openings more deterministic and less variable**: Temperature thấp có thể làm cùng lời chào lặp ổn định hơn thay vì loại bỏ.

**Cần xem lại:** Một số model hiện tại không hỗ trợ assistant prefill. Khóa thiếu điều kiện model và hướng dẫn phong cách system cũng hợp lý.

**Tham khảo:**

- [Create a Message](https://platform.claude.com/docs/en/api/messages/create)
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**partial assistant message, Implement post-processing, responses, openings more deterministic[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q147 · single choice · — not answered

What distinguishes a true model-driven agentic loop from a pre-configured decision tree execution?

- ✅ **A.** The model dynamically reasons about which tool to call next based on the provided context and previous tool results.
- **B.** The loop requires a human-in-the-loop checkpoint at every turn to validate the next action.
- **C.** The loop relies exclusively on a sequence of PreTool1Jse hooks to determine the control flow.
- **D.** The loop executes a hardcoded sequence of tools mapped to predefined user intents.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The model dynamically reasons about which tool to call next based on the provided context and previous tool results.

Agentic loop dùng kết quả công cụ và ngữ cảnh mới để model quyết định bước tiếp theo. Luồng quyết định cứng có thể tự động nhưng lựa chọn đường đi đã được lập trình trước, nên không có cùng cơ chế suy luận động.

#### Vì sao các phương án khác không phù hợp?

- **The loop executes a hardcoded sequence of tools mapped to predefined user intents.**: Chuỗi tool cứng theo intent mô tả workflow định trước, không phải lựa chọn động được hỏi.
- **The loop relies exclusively on a sequence of PreTool1Jse hooks to determine the control flow.**: Hook riêng không tạo lý luận chọn bước của model.
- **The loop requires a human-in-the-loop checkpoint at every turn to validate the next action.**: Human checkpoint có thể dùng theo rủi ro nhưng không là điều kiện định nghĩa mỗi vòng agent.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**model dynamically reasons, Agentic loop, predefined user intents, PreTool1Jse, human-in-the-loop checkpoint[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q148 · single choice · — not answered

What is the primary risk associated with applying progressive summarization techniques to a long-running customer support session?

- **A.** It bypasses the stop_reason logic of the agentic loop.
- **B.** It forces the agent to use tool_choice: "auto".
- ✅ **C.** It silently condenses and loses critical specific details such as dates, exact amounts, and unique IDs.
- **D.** It frequently causes the Token Context Window to exceed maximum limits.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** It silently condenses and loses critical specific details such as dates, exact amounts, and unique IDs.

Tóm tắt lặp có thể loại mất ngày, số tiền và ID vì chúng trông như chi tiết nhỏ dù quyết định hành động sau đó. Giữ các trường quan trọng dưới dạng cấu trúc hoặc lưu bền vững giảm rủi ro mất thông tin âm thầm; mục đích tóm tắt vẫn là giảm context.

#### Vì sao các phương án khác không phù hợp?

- **It bypasses the stop_reason logic of the agentic loop.**: Tóm tắt dữ liệu không tự thay logic stop_reason của vòng API.
- **It frequently causes the Token Context Window to exceed maximum limits.**: Tóm tắt thường giảm context; rủi ro chính là mất chi tiết chứ không tự vượt giới hạn.
- **It forces the agent to use tool_choice: "auto".**: Không có quan hệ bắt buộc giữa summarization và tool_choice:auto.

**Tham khảo:**

- [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**IDs, stop_reason logic, Token Context Window, tool_choice, summarization[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q149 · single choice · — not answered

When a tool lookup (e.g., get_customer) returns multiple matches, what is the most reliable way for the agent to proceed?

- ✅ **A.** Instruct the agent to ask the user for additional identifiers for clarification.
- **B.** Automatically escalate to a human agent.
- **C.** Return a structured error and terminate the workflow.
- **D.** Select the most recently active account using a heuristic.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Instruct the agent to ask the user for additional identifiers for clarification.

Nội dung được khóa nguồn chọn: Instruct the agent to ask the user for additional identifiers for clarification.. Multiple matches (nhiều kết quả khớp) nghĩa là chưa xác định duy nhất khách hàng. Hỏi thêm một định danh giúp chọn đúng tài khoản trước thao tác tiếp theo, giảm nguy cơ tác động nhầm mà không cần chuyển người quá sớm.

#### Vì sao các phương án khác không phù hợp?

- **Automatically escalate to a human agent.**: Automatically escalate to a human agent. — Có thể chuyển người nếu không xác minh được sau đó, nhưng nhiều kết quả ban đầu thường xử lý được bằng hỏi thêm định danh.
- **Select the most recently active account using a heuristic.**: Select the most recently active account using a heuristic. — Hoạt động gần nhất không chứng minh đó là tài khoản của người đang yêu cầu.
- **Return a structured error and terminate the workflow.**: Return a structured error and terminate the workflow. — Nhiều kết quả là dữ liệu cần làm rõ, không nhất thiết lỗi phải kết thúc toàn bộ quy trình.

**Tham khảo:**

- [Customer support agent](https://platform.claude.com/docs/en/about-claude/use-case-guides/customer-support-chat)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**additional identifiers, Multiple matches, Automatically escalate, recently active account, structured error[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q150 · single choice · — not answered

When analyzing complex legal cases that cite multiple precedents, the document analysis subagent processes each sequentially. A landmark case citing 12 precedents takes over 3 minutes to analyze completely. What's the most effective way to reduce this latency while preserving the coordinator's ability to monitor and debug the system?

- **A.** Enable the document analysis subagent to spawn its own specialized subagents dynamically when it encounters cases with many citations
- **B.** Implement a message queue where precedent analysis tasks are processed asynchronously by a pool of worker agents
- ✅ **C.** Have the coordinator spawn parallel document analysis subagents, each handling a subset of precedents, then aggregate results before synthesis
- **D.** Create a recursive agent hierarchy where analysis agents subdivide work among child agents until reading single-precedent granularity

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Have the coordinator spawn parallel document analysis subagents, each handling a subset of precedents, then aggregate results before synthesis

Coordinator chia các án lệ độc lập cho nhiều agent phân tích chạy song song rồi gom kết quả trước tổng hợp. Cách này giảm thời gian xử lý tuần tự và giữ một nơi theo dõi phân công, lỗi.

#### Vì sao các phương án khác không phù hợp?

- **Enable the document analysis subagent to spawn its own specialized subagents dynamically when it encounters cases with many citations**: Cho worker tự tạo agent con có thể làm việc điều phối và theo dõi lỗi tập trung khó hơn.
- **Implement a message queue where precedent analysis tasks are processed asynchronously by a pool of worker agents**: Hàng đợi worker có thể chạy đồng thời nhưng thêm hạ tầng thay vì trực tiếp giữ khả năng giám sát đã yêu cầu.
- **Create a recursive agent hierarchy where analysis agents subdivide work among child agents until reading single-precedent granularity**: Chia đệ quy tăng tầng phối hợp trong khi chia phẳng mười hai án lệ đã đủ.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**document analysis subagents, document analysis subagent, where precedent analysis, reading single-precedent granularity[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q151 · single choice · — not answered

When building a conversation loop to handle multi-turn tool calling, what is the only reliable signal to determine when Claude has finished requesting tools and the loop should terminate?

- **A.** The assistant text content includes the phrase 'task complete'.
- **B.** The model's self-reported confidence score reaches 0.9.
- **C.** The token count reaches the predefined limit.
- ✅ **D.** The stop_reason field of the API response equals end_turn.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The stop_reason field of the API response equals end_turn.

stop_reason:end_turn là tín hiệu API rằng model kết thúc lượt thay vì đang yêu cầu tool. Ứng dụng phải đọc control field này, không đoán từ văn bản; các lý do dừng khác như max_tokens cần nhánh xử lý riêng chứ không coi là thành công mặc định.

#### Vì sao các phương án khác không phù hợp?

- **The model's self-reported confidence score reaches 0.9.**: Confidence không điều khiển trạng thái tool-use của API.
- **The assistant text content includes the phrase 'task complete'.**: Câu “task complete” là văn bản sinh ra và có thể đi cùng trạng thái khác.
- **The token count reaches the predefined limit.**: Chạm giới hạn token có thể là output bị cắt, không phải hoàn tất công việc.

**Tham khảo:**

- [Handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, tool, self-reported confidence score, assistant text content, token count reaches[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q152 · single choice · — not answered

When configuring a JSON extraction schema for document categorization where new or unexpected document types might appear, what is the recommended design pattern?

- **A.** Use a rigid Enum containing only the currently known document types.
- **B.** Use a PreToolUse hook to intercept and reject unknown document types.
- ✅ **C.** Include an other enum value paired with a document_type_detail string field for extensible categorization.
- **D.** Use an open-ended string field with no constraints to maximize flexibility.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Include an other enum value paired with a document_type_detail string field for extensible categorization.

Nội dung được khóa nguồn chọn: Include an other enum value paired with a document_type_detail string field for extensible categorization.. New or unexpected types (loại mới hoặc bất ngờ) cần một đường biểu diễn hợp lệ mà không ép đoán loại cũ. Enum other giữ tập nhãn ổn định cho downstream; document_type_detail lưu tên loại chưa biết để sau này rà soát và mở rộng taxonomy.

#### Vì sao các phương án khác không phù hợp?

- **Use an open-ended string field with no constraints to maximize flexibility.**: Use an open-ended string field with no constraints to maximize flexibility. — Chuỗi tự do linh hoạt nhưng mất tập nhãn chuẩn, làm các cách viết cùng loại phân mảnh dữ liệu.
- **Use a rigid Enum containing only the currently known document types.**: Use a rigid Enum containing only the currently known document types. — Enum kín buộc loại chưa biết thành một nhãn không phù hợp hoặc tạo lỗi xác thực.
- **Use a PreToolUse hook to intercept and reject unknown document types.**: Use a PreToolUse hook to intercept and reject unknown document types. — Loại bỏ mọi loại chưa biết làm mất dữ liệu hợp lệ và không đáp ứng khả năng mở rộng.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**categorization, open-ended string field, currently known document, PreToolUse[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q153 · single choice · — not answered

When designing an extraction system for documents with highly varied structures (e.g., inline citations versus bibliographies), what is the most effective prompt engineering technique to achieve consistent output?

- **A.** Use dynamic adaptive decomposition to spawn a subagent for each distinct document type.
- **B.** Rely exclusively on a strict JSON schema and avoid providing any examples to prevent overfitting.
- ✅ **C.** Provide few-shot examples demonstrating correct extraction from documents with varied formats.
- **D.** Implement a PreToolUse hook to normalize the document structure before it reaches the context window.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Provide few-shot examples demonstrating correct extraction from documents with varied formats.

Nội dung trích dẫn nằm ở nhiều cấu trúc nhưng đầu ra cần nhất quán. Ví dụ lấy đúng dữ liệu từ inline citations và bibliography chỉ cho model cách ánh xạ các dạng nguồn về cùng yêu cầu, trong khi schema chỉ ràng buộc hình dạng kết quả.

#### Vì sao các phương án khác không phù hợp?

- **Use dynamic adaptive decomposition to spawn a subagent for each distinct document type.**: Tạo agent cho mọi loại tài liệu thêm tổ chức trước khi thử ví dụ trực tiếp.
- **Implement a PreToolUse hook to normalize the document structure before it reaches the context window.**: PreToolUse không tự hiểu hoặc chuẩn hóa mọi cấu trúc tài liệu; cần code riêng.
- **Rely exclusively on a strict JSON schema and avoid providing any examples to prevent overfitting.**: Schema đúng không chỉ ra nội dung nào trong cấu trúc nguồn tương ứng từng trường.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**few-shot examples demonstrating, inline citations, dynamic adaptive decomposition, PreToolUse, JSON[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q154 · single choice · — not answered

When generating complex mock data setups for integration tests, natural language descriptions often produce inconsistent structural results from Claude. What is the most effective technique to fix this?

- **A.** Use the /compact command before requesting the test generation.
- ✅ **B.** Provide 2-3 concrete input/output examples demonstrating the exact expected transformation.
- **C.** Ask Claude to evaluate its own test generation output before returning it.
- **D.** Increase the max_tokens parameter to give the model more space to reason.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Provide 2-3 concrete input/output examples demonstrating the exact expected transformation.

Nội dung được khóa nguồn chọn: Provide 2-3 concrete input/output examples demonstrating the exact expected transformation.. Inconsistent structural results (cấu trúc kết quả không nhất quán) cần ví dụ cho đúng phép biến đổi mong đợi. Vài cặp input/output cụ thể cho thấy quan hệ trường, kiểu lồng và giá trị liên quan mà mô tả tự nhiên để ngỏ; số ví dụ là gợi ý của tình huống, không phải định luật cứng.

#### Vì sao các phương án khác không phù hợp?

- **Use the /compact command before requesting the test generation.**: Use the /compact command before requesting the test generation. — /compact giải phóng context chứ không định nghĩa cấu trúc mock data cần tạo.
- **Increase the max_tokens parameter to give the model more space to reason.**: Increase the max_tokens parameter to give the model more space to reason. — Thêm token chỉ mở dung lượng, không chỉ ra cấu trúc nào là đúng.
- **Ask Claude to evaluate its own test generation output before returning it.**: Ask Claude to evaluate its own test generation output before returning it. — Tự đánh giá vẫn thiếu mẫu chuẩn, nên có thể lặp lại chính cách hiểu mơ hồ ban đầu.

**Tham khảo:**

- [Increase output consistency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Provide 2, Inconsistent structural results, command before requesting, max_tokens parameter, Ask Claude[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q155 · single choice · — not answered

When implementing a multi-agent research system for a enterprise application, a coordinator agent must delegate a market analysis task to a specialized subagent. What is the correct approach for passing context to this subagent?

- **A.** Use the /compact command to summarize the coordinator history before passing it to the subagent.
- ✅ **B.** Pass only the specific, explicit context relevant to the subagent's assigned subtask in the prompt.
- **C.** Allow the subagent to access a shared global state object where the coordinator writes its findings.
- **D.** Share the entire coordinator conversation history to ensure the subagent has maximum context.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Pass only the specific, explicit context relevant to the subagent's assigned subtask in the prompt.

Nội dung được khóa nguồn chọn: Pass only the specific, explicit context relevant to the subagent's assigned subtask in the prompt.. Từ khóa relevant to the assigned subtask (liên quan việc được giao) yêu cầu coordinator chuyển rõ mục tiêu, số liệu và ràng buộc cần thiết. Cửa sổ riêng của subagent không tự biết những phát hiện trước đó; thông tin tối thiểu ở đây phải đủ dùng, không chỉ là một chỉ thị mơ hồ.

#### Vì sao các phương án khác không phù hợp?

- **Share the entire coordinator conversation history to ensure the subagent has maximum context.**: Share the entire coordinator conversation history to ensure the subagent has maximum context. — Toàn bộ lịch sử chứa nhiều bước không liên quan, làm loãng phần cần dùng và tăng chi phí.
- **Allow the subagent to access a shared global state object where the coordinator writes its findings.**: Allow the subagent to access a shared global state object where the coordinator writes its findings. — Kho dùng chung có thể là thiết kế hợp lệ khi có quyền và chỉ dẫn đọc, nhưng tự nó không bảo đảm subagent nhận đúng ngữ cảnh.
- **Use the /compact command to summarize the coordinator history before passing it to the subagent.**: Use the /compact command to summarize the coordinator history before passing it to the subagent. — /compact giảm dung lượng lịch sử nhưng không thay việc chọn thông tin phù hợp cho nhiệm vụ này.

**Tham khảo:**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**explicit context relevant, coordinator[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q156 · single choice · — not answered

When implementing a self-evaluation loop for structured data extraction, your agent reports 96% aggregate accuracy, but downstream users complain about frequent errors on complex contracts. What monitoring methodology resolves this evaluation visibility gap?

- ✅ **A.** Tracking accuracy by specific document type and field segment (stratified metrics).
- **B.** Increasing the overall sampling size randomly to capture a broader dataset.
- **C.** Switching entirely to the Message Batches API for asynchronous processing.
- **D.** Executing the evaluation passes inside a PreToolUse hook.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Tracking accuracy by specific document type and field segment (stratified metrics).

Nội dung được khóa nguồn chọn: Tracking accuracy by specific document type and field segment (stratified metrics).. 96% aggregate accuracy (độ đúng gộp) che khuất nhóm complex contracts. Tách số đo theo loại tài liệu và từng trường cho thấy lỗi tập trung ở đâu, từ đó thiết kế ngưỡng và tập thử đúng nhóm thay vì tối ưu một trung bình.

#### Vì sao các phương án khác không phù hợp?

- **Increasing the overall sampling size randomly to capture a broader dataset.**: Increasing the overall sampling size randomly to capture a broader dataset. — Mẫu ngẫu nhiên lớn hơn có thể giảm nhiễu nhưng vẫn che nhóm hợp đồng khó nếu chỉ báo cáo một tỷ lệ tổng.
- **Switching entirely to the Message Batches API for asynchronous processing.**: Switching entirely to the Message Batches API for asynchronous processing. — Batch thay đổi thời điểm và đơn giá xử lý, không cung cấp phân tích lỗi theo phân khúc.
- **Executing the evaluation passes inside a PreToolUse hook.**: Executing the evaluation passes inside a PreToolUse hook. — Hook trước công cụ không tự tạo tập đánh giá hay số đo theo loại tài liệu.

**Tham khảo:**

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**specific document type, aggregate accuracy, sampling size randomly, Message Batches API, PreToolUse[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q157 · single choice · — not answered

When implementing a structured error response for an MCP tool, which property explicitly indicates to the agent whether it should attempt the exact same tool call again?

- **A.** errorCategory
- **B.** isError
- ✅ **C.** isRetryable
- **D.** tool_choice

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** isRetryable

isRetryable cho biết cùng lời gọi có nên thử lại sau lỗi tạm thời. Cờ isError chỉ nói có lỗi, nên cần thêm ý nghĩa recoverability trong hợp đồng kết quả của ứng dụng; đây không phải trường chuẩn bắt buộc do MCP quy định.

#### Vì sao các phương án khác không phù hợp?

- **isError**: isError không phân biệt lỗi tạm thời với lỗi vĩnh viễn.
- **errorCategory**: errorCategory phân nhóm nguyên nhân nhưng chưa trực tiếp quyết định retry an toàn.
- **tool_choice**: tool_choice điều khiển chọn tool, không mô tả khả năng phục hồi của kết quả.

**Cần xem lại:** isRetryable là tên trường do ứng dụng thiết kế; không mô tả như thuộc tính chuẩn bắt buộc của MCP.

**Tham khảo:**

- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**isRetryable, isError, MCP, errorCategory, tool_choice[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q158 · single choice · — not answered

When implementing structured data extraction for a application, what does utilizing tool_use with a strict JSON schema explicitly guarantee?

- **A.** Both structural compliance and semantic correctness of the extracted data.
- ✅ **B.** Structural compliance, ensuring valid JSON syntax and required fields, but not semantic accuracy.
- **C.** Elimination of all hallucinations and inaccurate data extraction.
- **D.** Automatic retry loops if the extracted values fail business logic validation.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Structural compliance, ensuring valid JSON syntax and required fields, but not semantic accuracy.

Schema enforcement kiểm tra hình dạng: JSON hợp lệ, trường bắt buộc và kiểu. Một tổng tiền sai vẫn có thể đúng kiểu số, nên cần validation nghiệp vụ hoặc đối chiếu nguồn để kiểm tra nghĩa; giới hạn này áp dụng khi strict mode thực sự được bật.

#### Vì sao các phương án khác không phù hợp?

- **Both structural compliance and semantic correctness of the extracted data.**: Tuân cấu trúc không chứng minh giá trị phản ánh đúng tài liệu.
- **Elimination of all hallucinations and inaccurate data extraction.**: Schema không loại mọi hallucination vì giá trị bịa vẫn có thể đúng kiểu.
- **Automatic retry loops if the extracted values fail business logic validation.**: Validation nghiệp vụ và retry phải do ứng dụng tổ chức, không tự sinh từ schema.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**JSON, Both structural compliance, inaccurate data extraction, business logic validation[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q159 · single choice · — not answered

When implementing your lookup_order MCP tool, the backend sometimes returns errors (e.g., "Order not found" or temporary database failures). What is the correct pattern for communicating these errors back to the agent?

- **A.** Log the error server-side and return an empty result to avoid confusing the model
- **B.** Throw an exception from the tool handler so the agent framework can catch and log it
- **C.** Return a success response with a "status" field indicating the error type
- ✅ **D.** Return the error message in the tool result content with the isError flag set to true

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return the error message in the tool result content with the isError flag set to true

Trả kết quả tool mà model thấy được, gồm mô tả lỗi và isError true cho lần tra thất bại. Nhờ đó phân biệt lỗi với kết quả rỗng thành công và chọn khôi phục theo nguyên nhân.

#### Vì sao các phương án khác không phù hợp?

- **Log the error server-side and return an empty result to avoid confusing the model**: Chỉ log ở server che lỗi khỏi agent và làm kết quả rỗng gây hiểu nhầm.
- **Throw an exception from the tool handler so the agent framework can catch and log it**: Exception thô chỉ đủ khi framework đổi thành lỗi tool an toàn model thấy được; chỉ log không phải bàn giao.
- **Return a success response with a "status" field indicating the error type**: Vỏ thành công với status tùy ý làm mờ tín hiệu lỗi thực thi chuẩn MCP.

**Tham khảo:**

- [MCP tools specification: error handling](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/draft/server/tools.mdx)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**tool result content, error server-side, tool handler so, success response, MCP[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q160 · single choice · — not answered

When researching "renewable energy adoption," the web search agent returns recent statistics (2024: 35% adoption) while the document analysis agent extracts data from internal reports (2022: 18% adoption). The synthesis agent incorrectly flags these as contradictory sources rather than recognizing the data shows growth over time. What change would best enable the synthesis agent to correctly interpret such temporal differences?

- ✅ **A.** Require subagents to include publication or data collection dates in their structured outputs.
- **B.** Add a conflict resolution agent that automatically discards older data when newer data exists for the same metric.
- **C.** Configure the web search agent to only return results from the past 6 months
- **D.** Instruct the synthesis agent to always treat the most recent data as authoritative and place older findings in a separate historical appendix.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Require subagents to include publication or data collection dates in their structured outputs.

Gắn ngày công bố hoặc thu thập vào đầu ra có cấu trúc để agent hiểu 18% năm 2022 và 35% năm 2024 là số liệu ở hai thời điểm. Khi đó có thể nhận ra tăng trưởng thay vì kết luận mâu thuẫn cùng thời điểm.

#### Vì sao các phương án khác không phù hợp?

- **Instruct the synthesis agent to always treat the most recent data as authoritative and place older findings in a separate historical appendix.**: Luôn ưu tiên số mới che khuất lịch sử và không thiết lập mốc thời gian để so sánh.
- **Add a conflict resolution agent that automatically discards older data when newer data exists for the same metric.**: Bỏ dữ liệu cũ làm mất mốc gốc cần thiết để nhận ra thay đổi theo thời gian.
- **Configure the web search agent to only return results from the past 6 months**: Giới hạn tìm kiếm sáu tháng loại bằng chứng cũ hữu ích mà vẫn chưa gắn ngày cho báo cáo nội bộ.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**their structured outputs, separate historical appendix, automatically discards older, web search agent[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q161 · single choice · — not answered

When the agent calls lookup order and receives order details showing the item was purchased 45 days ago, how does the agentic loop determine whether to call process refund escalate to human next?

- **A.** The agent follows a pre-configured decision tree mapping order attributes to specific tool calls.
- **B.** The agent executes the remaining steps in a tool sequence planned at the start of the request.
- ✅ **C.** The order details are added to the conversation and the model reasons about which action to take.
- **D.** The orchestration layer automatically routes to the next tool based on the order's status field.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The order details are added to the conversation and the model reasons about which action to take.

Thêm kết quả tra đơn vào hội thoại rồi để model chọn hành động được phép tiếp theo dựa chính sách và bằng chứng mới. Đây là bước quyết định do model điều khiển trong vòng agent.

#### Vì sao các phương án khác không phù hợp?

- **The agent executes the remaining steps in a tool sequence planned at the start of the request.**: Chuỗi cố định từ đầu không thích nghi tốt khi kết quả đơn làm đổi điều kiện xử lý.
- **The agent follows a pre-configured decision tree mapping order attributes to specific tool calls.**: Cây quyết định định sẵn là thiết kế workflow hợp lệ nhưng khác vòng do model quyết định đang hỏi.
- **The orchestration layer automatically routes to the next tool based on the order's status field.**: Định tuyến tự động chỉ theo status là logic điều phối, không phải model suy luận kết quả đang mô tả.

**Cần xem lại:** Đề bị cắt quanh hai hành động ứng viên; cơ chế vòng agent vẫn rõ nhưng cần khôi phục chữ.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**The order details, tool sequence planned, pre-configured decision tree, orchestration layer automatically[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q162 · single choice · — not answered

When two subagents at quicktechie.com provide conflicting statistical data from different credible sources during a synthesis task, what is the architecturally correct pattern for handling this uncertainty?

- **A.** Silently average the conflicting numerical values to provide a balanced estimate to the user.
- ✅ **B.** Preserve both values and explicitly annotate the conflict with source attribution, letting the coordinator or user reconcile it.
- **C.** Drop the contested data point entirely to ensure the final report only contains unified facts.
- **D.** Arbitrarily select the value from the most recently updated source to resolve the conflict smoothly.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Preserve both values and explicitly annotate the conflict with source attribution, letting the coordinator or user reconcile it.

Hai nguồn đáng tin nhưng số khác nhau cần được giữ kèm xuất xứ để đối chiếu định nghĩa, thời điểm và phương pháp. Ghi rõ xung đột tránh tạo sự chắc chắn giả; coordinator hoặc người dùng có thể quyết định cách hòa giải dựa trên bằng chứng.

#### Vì sao các phương án khác không phù hợp?

- **Arbitrarily select the value from the most recently updated source to resolve the conflict smoothly.**: Nguồn mới hơn không tự bảo đảm cùng phép đo hoặc đúng hơn.
- **Silently average the conflicting numerical values to provide a balanced estimate to the user.**: Trung bình âm thầm tạo số mới không được nguồn nào xác nhận.
- **Drop the contested data point entirely to ensure the final report only contains unified facts.**: Bỏ dữ kiện tranh chấp che mất sự không chắc chắn có ích cho người đọc.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Preserve both values, recently updated source, conflicting, contains unified facts[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q163 · single choice · — not answered

When using Claude Code for test generation and feature implementation, what is the recommended Test-Driven Development (TDD) iterative refinement pattern?

- **A.** Write implementation write tests -> prompt Claude to 'make it better' -> refactor.
- **B.** Run the /test slash command to automatically infer and generate missing unit tests for the entire project.
- ✅ **C.** Write a failing test -> implement code to pass the test -> run tests -> refine implementation while keeping tests green.
- **D.** Use Plan Mode to write all tests simultaneously, then execute them in a single batch.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Write a failing test -> implement code to pass the test -> run tests -> refine implementation while keeping tests green.

TDD bắt đầu từ test đỏ thể hiện hành vi mong muốn, viết phần triển khai đủ qua test, rồi chạy lại và cải tiến mà giữ xanh. Mỗi vòng dùng kết quả thực thi để kiểm chứng thay đổi, thay vì chỉ đánh giá bằng lời “tốt hơn”.

#### Vì sao các phương án khác không phù hợp?

- **Run the /test slash command to automatically infer and generate missing unit tests for the entire project.**: Không có lệnh /test mặc định được bảo đảm suy ra mọi test thiếu trong dự án.
- **Use Plan Mode to write all tests simultaneously, then execute them in a single batch.**: Viết hết cùng lúc trì hoãn phản hồi đỏ-xanh của từng hành vi.
- **Write implementation write tests -> prompt Claude to 'make it better' -> refactor.**: Viết implementation trước và “make it better” không định rõ tiêu chí hành vi đầu tiên.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**implementation while keeping, TDD, generate missing unit, Use Plan Mode, Write implementation write[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q164 · single choice · — not answered

When using the Claude API, how must a system prompt be formatted to successfully utilize prompt caching?

- ✅ **A.** Structure the system prompt as a dictionary with a text block and include a cache_control field set to {"type": " ephemeral " }
- **B.** Provide the system prompt as a standard string and set prompt_caching: true at the top level of the API request.
- **C.** Include the system prompt inside an XML block labeled .
- **D.** Use the Message Batches API to ensure the system prompt is automatically cached across all batched requests.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Structure the system prompt as a dictionary with a text block and include a cache_control field set to {"type": " ephemeral " }

Ý định của khóa là đặt cache_control với type ephemeral ở block văn bản system cần làm điểm cache. API dùng danh sách content blocks cho system khi đánh dấu block; wording “dictionary” và khoảng trắng trong “ ephemeral ” không nên được chép thành payload chính xác.

#### Vì sao các phương án khác không phù hợp?

- **Provide the system prompt as a standard string and set prompt_caching: true at the top level of the API request.**: prompt_caching:true không phải trường bật cache đúng như mô tả.
- **Include the system prompt inside an XML block labeled .**: XML chỉ là nội dung prompt, không tự cấu hình caching.
- **Use the Message Batches API to ensure the system prompt is automatically cached across all batched requests.**: Gửi batch không tự đánh dấu system prompt làm điểm cache dùng chung.

**Cần xem lại:** Đề nói “must” quá rộng và mô tả payload thiếu chính xác; current API còn hỗ trợ automatic caching qua cache_control cấp request.

**Tham khảo:**

- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**cache_control field set, API, true at the top level of the API request., XML, Message Batches API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q165 · single choice · — not answered

When writing tool descriptions to ensure reliable LLM tool selection, which elements are strictly essential to include beyond a basic statement of purpose?

- **A.** The internal backend infrastructure routing logic and database schema definitions.
- ✅ **B.** Input format specifications, example queries, edge cases, and explicit boundary conditions versus similar tools.
- **C.** The specific token cost of the tool execution to optimize context window budgeting.
- **D.** At least 15 few-shot examples demonstrating the JSON syntax required to invoke the tool.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Input format specifications, example queries, edge cases, and explicit boundary conditions versus similar tools.

Model cần biết cách đưa đầu vào, khi nào dùng và khi nào không dùng tool, nhất là khi có tool gần nghĩa. Mô tả format, ví dụ, edge case và ranh giới giúp chọn đúng giao diện trước khi gọi; không nhất thiết phải lộ chi tiết backend.

#### Vì sao các phương án khác không phù hợp?

- **The internal backend infrastructure routing logic and database schema definitions.**: Chi tiết routing và toàn bộ schema database thường không cần để chọn tool đúng.
- **At least 15 few-shot examples demonstrating the JSON syntax required to invoke the tool.**: Không có yêu cầu phổ quát phải đủ 15 ví dụ cho mỗi tool.
- **The specific token cost of the tool execution to optimize context window budgeting.**: Chi phí token không nói tool có nhận đúng dữ liệu hay giải quyết đúng tác vụ.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**explicit boundary conditions, tool, internal backend infrastructure, JSON[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q166 · single choice · — not answered

Which of the following is considered a valid, architecturally sound trigger for escalating an autonomous agent session to a human agent?

- **A.** The customer's text exhibits highly negative sentiment.
- **B.** The conversation length exceeds 5 turns.
- **C.** The model's self-reported conversational confidence score drops below 0.6.
- ✅ **D.** A policy gap is detected that is not covered by existing knowledge base rules.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** A policy gap is detected that is not covered by existing knowledge base rules.

Nội dung được khóa nguồn chọn: A policy gap is detected that is not covered by existing knowledge base rules.. Policy gap (khoảng trống chính sách) nghĩa là agent thiếu quy tắc được phê chuẩn để quyết định. Chuyển người có thẩm quyền xử lý sự thiếu hụt này, thay vì tự sáng tác quy định từ sự tự tin hay cảm xúc khách hàng.

#### Vì sao các phương án khác không phù hợp?

- **The customer's text exhibits highly negative sentiment.**: The customer's text exhibits highly negative sentiment. — Cảm xúc tiêu cực không tự chứng minh thiếu khả năng; cần hỗ trợ phù hợp và chuyển người khi có yêu cầu hoặc quy tắc.
- **The model's self-reported conversational confidence score drops below 0.6.**: The model's self-reported conversational confidence score drops below 0.6. — Điểm tự báo 0.6 chưa được hiệu chuẩn nên không phải ngưỡng quyền hạn hay bằng chứng thiếu chính sách.
- **The conversation length exceeds 5 turns.**: The conversation length exceeds 5 turns. — Năm lượt không cho biết nhiệm vụ đã vượt quyền hay chưa; có quy trình hợp lệ cần nhiều lượt.

**Tham khảo:**

- [Customer support agent](https://platform.claude.com/docs/en/about-claude/use-case-guides/customer-support-chat)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**existing knowledge base, agent, highly negative sentiment, self-reported conversational confidence, conversation length exceeds[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q167 · single choice · — not answered

Which of the following tasks is the MOST appropriate use case for Direct Execution rather than Plan Mode?

- ✅ **A.** Fixing a specific bug with a clear stack trace in a single TypeScript file.
- **B.** Changing the state management library from Redux to Zustand across a large React application.
- **C.** Restructuring the database schema and updating all corresponding repository models.
- **D.** Designing an implementation approach for a new API integration with unknown dependencies.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Fixing a specific bug with a clear stack trace in a single TypeScript file.

Bug có stack trace rõ trong một file là việc có đích và phạm vi nhỏ: có thể đọc mã liên quan, sửa trực tiếp rồi kiểm chứng. Các thay đổi kiến trúc hoặc phụ thuộc chưa biết cần khảo sát và kế hoạch trước khi quyết định cách làm.

#### Vì sao các phương án khác không phù hợp?

- **Changing the state management library from Redux to Zustand across a large React application.**: Đổi thư viện state trên toàn ứng dụng có phạm vi và tương thích rộng.
- **Designing an implementation approach for a new API integration with unknown dependencies.**: API integration chưa biết phụ thuộc cần làm rõ thiết kế trước.
- **Restructuring the database schema and updating all corresponding repository models.**: Schema database cùng model liên quan cần kế hoạch thay đổi nhất quán.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**TypeScript, state management library, API, corresponding repository models[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q168 · single choice · — not answered

Which prompt revision is MOST likely to improve output quality?

- **A.** "Summarize this."
- ✅ **B.** Include objective, context, constraints, and expected format.
- **C.** "Help me."
- **D.** Use only uppercase letters.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Include objective, context, constraints, and expected format.

Nội dung được khóa nguồn chọn: Include objective, context, constraints, and expected format.. Objective, context, constraints, expected format (mục tiêu, bối cảnh, ràng buộc, định dạng) giảm những chỗ model phải đoán. Đầu vào mô tả rõ thành công trông thế nào sẽ giúp câu trả lời phù hợp nhu cầu hơn một câu lệnh chung chung.

#### Vì sao các phương án khác không phù hợp?

- **"Help me."**: "Help me." — Help me không chỉ rõ việc cần làm, dữ liệu hoặc kết quả mong đợi.
- **"Summarize this."**: "Summarize this." — Summarize this chưa cho biết người đọc, độ dài hay nội dung cần ưu tiên.
- **Use only uppercase letters.**: Use only uppercase letters. — Viết hoa không bổ sung yêu cầu hay tiêu chí đánh giá nội dung.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Include objective, Help me, Summarize, uppercase letters[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q169 · single choice · — not answered

Which statement BEST describes Retrieval-Augmented Generation?

- **A.** It changes token pricing.
- **B.** It permanently retrains Claude.
- **C.** It compresses model weights.
- ✅ **D.** It supplies relevant external knowledge during inference.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** It supplies relevant external knowledge during inference.

Nội dung được khóa nguồn chọn: It supplies relevant external knowledge during inference.. During inference (lúc tạo câu trả lời) là điểm phân biệt: RAG lấy tri thức bên ngoài liên quan rồi đưa vào context của yêu cầu hiện tại. Trọng số model không được thay đổi chỉ vì một tài liệu được truy xuất.

#### Vì sao các phương án khác không phù hợp?

- **It permanently retrains Claude.**: It permanently retrains Claude. — Truy xuất context không phải một quá trình huấn luyện lại vĩnh viễn.
- **It compresses model weights.**: It compresses model weights. — Nén trọng số là kỹ thuật triển khai model khác, không phải lấy dữ liệu làm bằng chứng.
- **It changes token pricing.**: It changes token pricing. — RAG thay nguồn thông tin đầu vào, không tự thay bảng giá token.

**Tham khảo:**

- [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**relevant external knowledge, permanently retrains Claude, compresses model weights, changes token pricing[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q170 · single choice · — not answered

Why is implementing an escalation rule based on a customer's negative sentiment considered an architectural anti-pattern?

- **A.** Negative sentiment triggers the model's Constitutional A1 safety filters, automatically terminating the session.
- ✅ **B.** Sentiment does not correlate with task complexity; an angry customer may have a straightforward request that the agent can resolve autonomously.
- **C.** Sentiment analysis requires fine-tuning a custom embedding model, which introduces latency.
- **D.** The system prompt naturally overrides sentiment triggers using the tool_choice: "auto" command.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Sentiment does not correlate with task complexity; an angry customer may have a straightforward request that the agent can resolve autonomously.

Khách bực bội có thể chỉ cần xử lý đơn giản; cảm xúc không tự chứng minh ngoại lệ chính sách hay thiếu quyền. Đánh giá escalation nên dựa yêu cầu người thật, quyền hạn và khả năng tiến triển thay vì lấy sentiment làm tín hiệu thay thế.

#### Vì sao các phương án khác không phù hợp?

- **Negative sentiment triggers the model's Constitutional A1 safety filters, automatically terminating the session.**: Không có quy tắc sản phẩm chung rằng cảm xúc tiêu cực tự chấm dứt session.
- **Sentiment analysis requires fine-tuning a custom embedding model, which introduces latency.**: Sentiment không bắt buộc fine-tune embedding riêng nên lý do kỹ thuật này sai.
- **The system prompt naturally overrides sentiment triggers using the tool_choice: "auto" command.**: tool_choice:auto không vô hiệu quy tắc sentiment hay xác lập logic escalation.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**straightforward request, Negative sentiment, Constitutional A1, analysis requires fine-tuning, "auto" command.[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q171 · single choice · — not answered

You are analyzing a massive legacy codebase and want to explore an alternative, potentially destructive refactoring approach without polluting your main session's context window. Which session management feature should you use?

- **A.** / clear
- ✅ **B.** fork session
- **C.** 
  - resume
- **D.** / compact

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** fork session

Cần thử một hướng refactor khác mà không trộn lịch sử vào nhánh chính. Fork session tạo nhánh từ hiểu biết hiện có để thảo luận phương án độc lập; nếu thực sự sửa file phá hủy, vẫn cần worktree hoặc bản sao vì fork hội thoại không cô lập filesystem.

#### Vì sao các phương án khác không phù hợp?

- **- resume**: Resume nối tiếp session hiện có nên không tạo nhánh thử riêng.
- **/ compact**: Compact rút lịch sử, không tạo hai hướng khám phá độc lập.
- **/ clear**: Clear làm mất ngữ cảnh cũ thay vì tái dùng nó trong một nhánh.

**Tham khảo:**

- [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**session, resume, compact, clear[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q172 · single choice · — not answered

You are building a classifier to categorize customer reviews, but the model struggles with ambiguous scenarios like sarcasm and mixed sentiments. You decide to use few-shot prompting. What is the recommended best practice for this scenario?

- **A.** Provide 8 to 10 examples to ensure every possible sentiment category is covered comprehensively.
- **B.** Avoid few-shot prompting and instead use a detailed system prompt explaining the exact definition of sarcasm.
- ✅ **C.** Provide 2 to 4 examples, ensuring that at least one example specifically addresses an ambiguous edge case like sarcasm.
- **D.** Provide exactly 1 example of a standard positive review to establish the JSON format.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Provide 2 to 4 examples, ensuring that at least one example specifically addresses an ambiguous edge case like sarcasm.

Lỗi tập trung ở sarcasm và cảm xúc pha trộn nên ví dụ cần chứa chính ca mơ hồ đó, không chỉ review tích cực dễ. Một tập nhỏ đa dạng giúp minh họa ranh giới phân loại; số 2–4 là gợi ý của nguồn chứ không phải mức tối ưu được bảo đảm cho mọi model.

#### Vì sao các phương án khác không phù hợp?

- **Provide exactly 1 example of a standard positive review to establish the JSON format.**: Một review tích cực dạy format nhưng không chỉ cách xử lý sarcasm.
- **Provide 8 to 10 examples to ensure every possible sentiment category is covered comprehensively.**: Nhiều ví dụ không tự bao phủ mọi tình huống hoặc bảo đảm hiệu quả hơn.
- **Avoid few-shot prompting and instead use a detailed system prompt explaining the exact definition of sarcasm.**: Định nghĩa bằng lời có ích nhưng bỏ bằng chứng input-output cho đúng ca đang lỗi.

**Cần xem lại:** Tài liệu khuyên ví dụ phù hợp, đa dạng; không xác nhận 2–4 luôn tốt hơn 8–10.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Provide 2, JSON, Provide 8, few-shot prompting[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q173 · single choice · — not answered

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high- ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools ( get_customer , lookup_order , process_refund , escalate_to_human ). Your target is 80%+ first-contact resolution while knowing when to escalate. A customer contacts the agent about a warranty claim on a power drill. Resolving this requires multiple sequential tool calls: get_customer to look up their account, lookup_order to find the purchase details, and then either process_refund or escalate_to_human depending on warranty eligibility. You're implementing the agentic loop that orchestrates these steps using the Claude API. What is the primary mechanism your application uses to determine whether to continue the loop or stop?

- **A.** You check whether Claude's response contains a text content block-if text is present, the agent has produced its final answer and the loop should exit.
- **B.** You track the number of tool calls made and exit the loop once a preconfigured maximum is reached.
- ✅ **C.** You check the stop_reason field in each API response-the loop continues while it equals "tool_use" and exits when it changes to "end_turn" or another terminal value.
- **D.** You manually set the tool_choice parameter to "none" after the final expected tool call to force Claude to stop requesting tools.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** You check the stop_reason field in each API response-the loop continues while it equals "tool_use" and exits when it changes to "end_turn" or another terminal value.

Nội dung được khóa nguồn chọn: You check the stop_reason field in each API response-the loop continues while it equals "tool_use" and exits when it changes to "end_turn" or another terminal value.. Vòng tool phụ thuộc stop_reason của phản hồi, không phải chuỗi văn bản. tool_use yêu cầu thực thi và trả kết quả; end_turn báo hết lượt. Các giá trị khác như max_tokens, pause_turn hoặc từ chối phải có nhánh xử lý riêng, không được coi mọi giá trị khác đều là hoàn thành thành công.

#### Vì sao các phương án khác không phù hợp?

- **You track the number of tool calls made and exit the loop once a preconfigured maximum is reached.**: You track the number of tool calls made and exit the loop once a preconfigured maximum is reached. — Giới hạn số tool call là hàng rào tài nguyên, không cho biết model đã xong yêu cầu hay còn cần kết quả.
- **You check whether Claude's response contains a text content block-if text is present, the agent has produced its final answer and the loop should exit.**: You check whether Claude's response contains a text content block-if text is present, the agent has produced its final answer and the loop should exit. — Text có thể xuất hiện cùng tool_use trước khi công cụ chạy, nên có text không có nghĩa đã xong.
- **You manually set the tool_choice parameter to "none" after the final expected tool call to force Claude to stop requesting tools.**: You manually set the tool_choice parameter to "none" after the final expected tool call to force Claude to stop requesting tools. — Ép none theo một chuỗi dự đoán có thể chặn tác vụ hợp lệ; cần dựa trên phản hồi thực tế.

**Tham khảo:**

- [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, preconfigured maximum, text content block-if, tool_choice parameter[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q174 · single choice · — not answered

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high- ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools ( get_customer , lookup_order , process_refund , escalate_to_human ). Your target is 80%+ first-contact resolution while knowing when to escalate. Your process_refund tool returns two types of errors: technical errors (“503 Service Unavailable”, “Connection timeout”) that are transient (~5% of calls), and business errors (“Order exceeds 30-day return window”, “Item already refunded”) that are permanent (~12% of calls). Monitoring shows the agent wastes 3–4 turns retrying business errors that can never succeed. Currently, both error types return only a plain text message to Claude. What’s the most effective way to reduce wasted retries while improving customer-facing response quality?

- ✅ **A.** Return structured error responses with " retriable " : false for business errors and a customer-friendly explanation for Claude to use.
- **B.** Add few-shot examples showing how to distinguish retriable from non-retriable errors by parsing error message text.
- **C.** Implement automatic retry logic at the tool layer for technical errors only, passing business errors to Claude without retries.
- **D.** Add a check_refund_eligibility tool that must be called before process_refund to prevent business rule violations.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return structured error responses with " retriable " : false for business errors and a customer-friendly explanation for Claude to use.

Lỗi quy tắc như quá hạn trả hàng không đổi khi thử lại cùng dữ liệu. Trường retriable:false cùng giải thích thân thiện cho model biết dừng retry lỗi nghiệp vụ và giải thích nguyên nhân, đồng thời tách khỏi lỗi 503 có thể phục hồi.

#### Vì sao các phương án khác không phù hợp?

- **Implement automatic retry logic at the tool layer for technical errors only, passing business errors to Claude without retries.**: Retry nội bộ giải quyết lỗi kỹ thuật nhưng chưa giúp model diễn giải mọi lỗi nghiệp vụ.
- **Add few-shot examples showing how to distinguish retriable from non-retriable errors by parsing error message text.**: Phân tích chuỗi thông báo bằng ví dụ dễ vỡ khi wording thay đổi.
- **Add a check_refund_eligibility tool that must be called before process_refund to prevent business rule violations.**: Kiểm tra eligibility thêm bước nhưng không thay thế hợp đồng lỗi cho tool refund.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Return structured error responses, technical errors, few-shot examples showing, check_refund_eligibility tool[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q175 · single choice · — not answered

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems. After deployment, you find that 12% of extractions contain semantic errors that pass JSON schema validation (e.g., a duration like "30 minutes" incorrectly placed in an ingredient quantity field). Human reviewers have capacity to check only 20% of extractions. Which approach most effectively allocates reviewer attention?

- **A.** Review all extractions from documents with formatting anomalies such as unusual layouts or mixed content types.
- **B.** Randomly sample 20% of extractions for review, using corrections to track accuracy and identify error patterns.
- **C.** Prioritize review of all extractions where required fields are empty or explicitly marked as not found.
- ✅ **D.** Have the model output field-level confidence scores, then calibrate review thresholds using a labeled validation set.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Have the model output field-level confidence scores, then calibrate review thresholds using a labeled validation set.

Nội dung được khóa nguồn chọn: Have the model output field-level confidence scores, then calibrate review thresholds using a labeled validation set.. Semantic errors pass schema (lỗi nghĩa vẫn qua schema) cần tín hiệu rủi ro ở từng trường, được đối chiếu với tập có nhãn. Hiệu chuẩn cho biết ngưỡng nào đưa lỗi thật vào 20% năng lực duyệt, thay vì tin một điểm confidence không được kiểm chứng.

#### Vì sao các phương án khác không phù hợp?

- **Prioritize review of all extractions where required fields are empty or explicitly marked as not found.**: Prioritize review of all extractions where required fields are empty or explicitly marked as not found. — Trường rỗng dễ nhận diện nhưng lỗi đang nêu là giá trị có mặt sai nghĩa, như duration lọt vào quantity.
- **Review all extractions from documents with formatting anomalies such as unusual layouts or mixed content types.**: Review all extractions from documents with formatting anomalies such as unusual layouts or mixed content types. — Bố cục lạ có thể tăng rủi ro nhưng không bắt được lỗi nghĩa ở tài liệu có định dạng bình thường.
- **Randomly sample 20% of extractions for review, using corrections to track accuracy and identify error patterns.**: Randomly sample 20% of extractions for review, using corrections to track accuracy and identify error patterns. — Mẫu ngẫu nhiên giúp đo chất lượng, nhưng trong giới hạn 20% nó không nhắm vào trường hợp lỗi nhiều nhất.

**Tham khảo:**

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**output field-level confidence, Semantic errors, extractions where required, formatting anomalies such, identify error patterns[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q176 · single choice · — not answered

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems. Testing reveals that when source documents are missing certain specifications, the model fabricates plausible- sounding values to satisfy your schema’s required fields. For example, a document mentioning only dimensions receives a fabricated “weight: 2.3 kg” in the extraction output. What schema design change most effectively addresses this hallucination behavior?

- **A.** Implement semantic validation that verifies each extracted value appears in or can be inferred from the source document text.
- **B.** Add a “confidence” field alongside each specification where the model self-reports its certainty, then filter out low-confidence extractions.
- **C.** Add explicit instructions to the prompt stating “only extract information explicitly stated in the document; use placeholder text for missing values.”
- ✅ **D.** Change fields that may not exist in source documents from required to optional, allowing the model to omit them.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Change fields that may not exist in source documents from required to optional, allowing the model to omit them.

Khi nguồn có thể không chứa cân nặng, schema bắt buộc tạo áp lực điền một giá trị. Cho phép bỏ trường không có bằng chứng biểu diễn sự thiếu dữ liệu hợp lệ, giảm động cơ bịa số; vẫn cần kiểm tra ngữ nghĩa với tài liệu.

#### Vì sao các phương án khác không phù hợp?

- **Add explicit instructions to the prompt stating “only extract information explicitly stated in the document; use placeholder text for missing values.”**: Placeholder text có thể sai kiểu số và không sửa trường bắt buộc.
- **Add a “confidence” field alongside each specification where the model self-reports its certainty, then filter out low-confidence extractions.**: Confidence tự báo không biến giá trị bịa thành dữ liệu có bằng chứng.
- **Implement semantic validation that verifies each extracted value appears in or can be inferred from the source document text.**: Validation có ích nhưng đề hỏi thay đổi schema để biểu diễn dữ liệu thiếu.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Change fields that may, source documents, extract information explicitly, out low-confidence extractions, Implement semantic validation[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q177 · single choice · — not answered

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems. Your extraction pipeline validates outputs against JSON schemas, but you need to implement human review given limited reviewer capacity (they can handle approximately 5% of total extraction volume). What's the most effective basis for selecting which extractions to route for human review?

- **A.** Randomly sample 5% of extractions for review.
- **B.** Route extractions containing specific high-priority entity types (e.g., financial figures, dates) for human review, regardless of extraction confidence.
- **C.** Route extractions for review only when downstream systems report data quality issues or processing failures.
- ✅ **D.** Route extractions where the model indicates low confidence or where source documents contain ambiguous or contradictory information.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Route extractions where the model indicates low confidence or where source documents contain ambiguous or contradictory information.

Nội dung được khóa nguồn chọn: Route extractions where the model indicates low confidence or where source documents contain ambiguous or contradictory information.. Limited 5% capacity (chỉ duyệt được 5%) cần ưu tiên tín hiệu rủi ro như nguồn mơ hồ hoặc mâu thuẫn. Low confidence chỉ nên dùng sau hiệu chuẩn hoặc kết hợp bằng chứng, vì điểm tự báo chưa chắc dự đoán lỗi; khóa không bảo đảm đủ năng lực nếu nhóm rủi ro vượt 5%.

#### Vì sao các phương án khác không phù hợp?

- **Randomly sample 5% of extractions for review.**: Randomly sample 5% of extractions for review. — Lấy mẫu ngẫu nhiên hữu ích để ước lượng chất lượng tổng nhưng có thể bỏ hầu hết trường hợp khó.
- **Route extractions for review only when downstream systems report data quality issues or processing failures.**: Route extractions for review only when downstream systems report data quality issues or processing failures. — Chờ downstream báo lỗi để lọt dữ liệu sai trước khi được kiểm tra.
- **Route extractions containing specific high-priority entity types (e.g., financial figures, dates) for human review, regardless of extraction confidence.**: Route extractions containing specific high-priority entity types (e.g., financial figures, dates) for human review, regardless of extraction confidence. — Một nhóm entity ưu tiên vẫn chứa nhiều kết quả rõ ràng; duyệt tất cả có thể dùng hết nguồn lực trước các mâu thuẫn ở nhóm khác.

**Tham khảo:**

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**documents contain ambiguous, Randomly sample 5, downstream systems, containing specific high-priority[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q178 · single choice · — not answered

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JSON schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems. Your extraction pipeline occasionally receives responses that cannot be parsed as valid JSON, causing downstream processing failures. The current implementation prompts Claude to return JSON in the response text and then parses it. What is the most reliable approach to ensure Claude returns valid, schema-compliant structured data?

- **A.** Use regular expressions to locate and extract JSON from the response text, handling cases where Claude includes explanatory text around the JSON block.
- **B.** Add explicit formatting instructions to the prompt with JSON examples, emphasizing that Claude must return only valid JSON with no surrounding text.
- ✅ **C.** Define a tool with a JSON schema specifying the expected structure, using tool use to constrain Claude’s output to schema-compliant JSON.
- **D.** Implement a retry loop that catches JSON parsing errors and re-prompts Claude with the error details, asking it to correct the malformed output.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Define a tool with a JSON schema specifying the expected structure, using tool use to constrain Claude’s output to schema-compliant JSON.

Đầu ra văn bản được yêu cầu “JSON” vẫn có thể hỏng cú pháp. Tool schema đưa cấu trúc về giao diện máy đọc; để cam kết tuân schema trong triển khai hiện hành cần strict tool use hoặc structured outputs, đồng thời kiểm tra trường hợp từ chối hay cắt đầu ra.

#### Vì sao các phương án khác không phù hợp?

- **Add explicit formatting instructions to the prompt with JSON examples, emphasizing that Claude must return only valid JSON with no surrounding text.**: Chỉ dẫn định dạng vẫn phụ thuộc model làm theo.
- **Use regular expressions to locate and extract JSON from the response text, handling cases where Claude includes explanatory text around the JSON block.**: Regex không ràng buộc kiểu hay bổ sung trường bị thiếu.
- **Implement a retry loop that catches JSON parsing errors and re-prompts Claude with the error details, asking it to correct the malformed output.**: Retry có thể khắc phục một lần lỗi nhưng không tạo ràng buộc cấu trúc.

**Cần xem lại:** Lựa chọn nói tool schema nhưng không nêu strict:true; tránh dạy rằng tool_use thường luôn bảo đảm schema.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**JSON[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q179 · single choice · — not answered

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JSON schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems. Your extraction system processes two document types: standard monthly reports, which are archived after processing, and urgent exception reports, which must trigger business alerts within 30 minutes of receipt. Both use the same JSON schema. You want to minimize API costs while meeting the latency requirements. How should you architect the processing pipeline?

- **A.** Submit all documents to the real-time Messages API to ensure consistent processing latency across document types.
- **B.** Queue all documents and submit hourly batches, flagging urgent documents for expedited handling when batch results return.
- **C.** Submit all documents to the Message Batches API with custom_id values for tracking. When results arrive, immediately process urgent documents and trigger delayed alerts for exceptions.
- ✅ **D.** Route standard reports to the Message Batches API for 50% cost savings, and route urgent exception reports to the real-time Messages API.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Route standard reports to the Message Batches API for 50% cost savings, and route urgent exception reports to the real-time Messages API.

“Within 30 minutes” loại batch khỏi luồng cảnh báo gấp vì thời gian xử lý không bảo đảm ngắn như vậy. Chia tuyến theo deadline dùng batch cho báo cáo lưu trữ và Messages API cho ngoại lệ, giữ tiết kiệm ở việc chờ được.

#### Vì sao các phương án khác không phù hợp?

- **Submit all documents to the Message Batches API with custom_id values for tracking. When results arrive, immediately process urgent documents and trigger delayed alerts for exceptions.**: custom_id giúp ghép kết quả, không đặt ưu tiên hay deadline xử lý.
- **Queue all documents and submit hourly batches, flagging urgent documents for expedited handling when batch results return.**: Chờ gom hàng giờ tự nó đã vượt hạn cảnh báo 30 phút.
- **Submit all documents to the real-time Messages API to ensure consistent processing latency across document types.**: Dùng realtime cho mọi tài liệu bỏ tiết kiệm ở báo cáo không khẩn cấp.

**Tham khảo:**

- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Message Batches API, Messages API, Within 30, flagging urgent documents[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q180 · single choice · — not answered

You are building developer productivity tools using the Claude Agent SDK. The agent helps engineers explore unfamiliar codebases, understand legacy systems, generate boilerplate code, and automate repetitive tasks using built-in tools (Read, Write, Bash, Grep, Glob) and Model Context Protocol (MCP) servers. Your agent has spent significant context exploring the rendering subsystem—reading shader code, buffer management, and frame synchronization logic. An engineer now asks it to understand how the physics engine integrates with rendering for collision debug overlays. You notice recent responses reference "typical rendering patterns" rather than the specific VulkanPipeline and FrameGraph classes it discovered earlier. What's the most effective approach to handle this transition while preserving accuracy?

- **A.** Spawn a sub-agent to explore physics independently, then manually synthesize its findings with the rendering knowledge accumulated in the main conversation.
- **B.** Use /clear to reset context completely, then start fresh with physics exploration using file paths from the project's CLAUDE.md.
- **C.** Continue in the current context with more targeted prompts referencing the specific classes by name.
- ✅ **D.** Summarize key rendering findings (including specific class names and architectural patterns), clear or reset the main context window (or delegate to a sub-agent seeded with that summary), then proceed with the physics integration exploration.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Summarize key rendering findings (including specific class names and architectural patterns), clear or reset the main context window (or delegate to a sub-agent seeded with that summary), then proceed with the physics integration exploration.

Dấu hiệu “typical rendering patterns” thay tên lớp thật cho thấy chi tiết đã bị loãng. Lưu tóm tắt có VulkanPipeline, FrameGraph và quan hệ cụ thể trước khi reset hoặc cấp cho subagent tạo lại điểm tựa đúng cho phần physics.

#### Vì sao các phương án khác không phù hợp?

- **Spawn a sub-agent to explore physics independently, then manually synthesize its findings with the rendering knowledge accumulated in the main conversation.**: Điều tra physics độc lập không được cấp rendering summary có thể bỏ quan hệ tích hợp cần tìm.
- **Use /clear to reset context completely, then start fresh with physics exploration using file paths from the project's CLAUDE.md.**: Clear không lưu phát hiện làm mất kiến thức rendering vừa tích lũy.
- **Continue in the current context with more targeted prompts referencing the specific classes by name.**: Nhắc tên lớp có ích nhưng không tự giải phóng context đã xuống chất lượng.

**Tham khảo:**

- [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**physics integration exploration, VulkanPipeline, FrameGraph, rendering knowledge accumulated, CLAUDE, targeted prompts referencing[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q181 · single choice · — not answered

You are building developer productivity tools using the Claude Agent SDK. The agent helps engineers explore unfamiliar codebases, understand legacy systems, generate boilerplate code, and automate repetitive tasks. It uses the built-in tools (Read, Write, Bash, Grep, Glob) and integrates with Model Context Protocol (MCP) servers. An engineer asks the agent to find all callers of a function before removing it. The function is defined in a core library but is also exposed through wrapper modules that rename the function for domain-specific use (e.g., `calculateTax` in the library becomes `computeOrderTax` in the orders module). What exploration strategy will most reliably identify all callers?

- ✅ **A.** Read the library and wrapper modules to identify all exposed names for the function, then Grep for each name across the codebase.
- **B.** Search for the function name in project documentation to understand intended usage patterns and navigate to documented integration points.
- **C.** Use Grep to find all files that import from the library or wrapper modules, then read each file to check whether it uses the function.
- **D.** Use Grep to search for the function's original name across the codebase.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Read the library and wrapper modules to identify all exposed names for the function, then Grep for each name across the codebase.

Nội dung được khóa nguồn chọn: Read the library and wrapper modules to identify all exposed names for the function, then Grep for each name across the codebase.. Before removing (trước khi xóa hàm) cần tìm cả tên gốc lẫn tên alias. Đọc thư viện và wrapper để lập tập tên rồi Grep từng tên nối bằng chứng từ khai báo tới nơi gọi, tránh bỏ computeOrderTax chỉ vì nó không chứa calculateTax.

#### Vì sao các phương án khác không phù hợp?

- **Search for the function name in project documentation to understand intended usage patterns and navigate to documented integration points.**: Search for the function name in project documentation to understand intended usage patterns and navigate to documented integration points. — Tài liệu có thể gợi ý nhưng thường không liệt kê đầy đủ mọi caller thực tế.
- **Use Grep to find all files that import from the library or wrapper modules, then read each file to check whether it uses the function.**: Use Grep to find all files that import from the library or wrapper modules, then read each file to check whether it uses the function. — Tìm mọi file import rồi đọc có thể đúng nhưng tốn hơn; chưa tận dụng các tên alias để truy vấn chính xác.
- **Use Grep to search for the function's original name across the codebase.**: Use Grep to search for the function's original name across the codebase. — Chỉ tìm calculateTax bỏ sót nơi gọi qua tên computeOrderTax hoặc alias khác.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**identify all exposed, Before removing, documented integration points, Use Grep[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q182 · single choice · — not answered

You are building developer productivity tools using the Claude Agent SDK. The agent helps engineers explore unfamiliar codebases, understand legacy systems, generate boilerplate code, and automate repetitive tasks. It uses the built-in tools (Read, Write, Bash, Grep, Glob) and integrates with Model Context Protocol (MCP) servers. An engineer asks the agent to find all files in the monorepo that import the @company/auth package to understand how authentication is used across services. Which built-in tool is most appropriate for this task?

- **A.** Bash, to execute find. -type d -name "auth" and explore matching directories
- **B.** Glob, to find files with "auth" in their filename or path
- ✅ **C.** Grep, to search for the import statement pattern across file contents
- **D.** Read, starting with package.json files to trace dependency declarations

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Grep, to search for the import statement pattern across file contents

Nội dung được khóa nguồn chọn: Grep, to search for the import statement pattern across file contents. Files that import a package (file có nội dung import) là truy vấn nội dung. Grep tìm pattern @company/auth trong các câu import dù filename không có chữ auth; sau đó có thể đọc các kết quả để hiểu cách dùng.

#### Vì sao các phương án khác không phù hợp?

- **Read, starting with package.json files to trace dependency declarations**: Read, starting with package.json files to trace dependency declarations — package.json cho biết dependency được khai báo, không chỉ ra mọi file thực sự import nó.
- **Glob, to find files with "auth" in their filename or path**: Glob, to find files with "auth" in their filename or path — Glob xét đường dẫn/tên file, không thấy import trong file tên khác.
- **Bash, to execute find. -type d -name "*auth*" and explore matching directories**: Bash, to execute find. -type d -name "*auth*" and explore matching directories — find theo tên thư mục auth không truy vấn câu import trong toàn monorepo.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**import statement pattern, trace dependency declarations, their filename, explore matching directories, monorepo[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q183 · single choice · — not answered

You are building developer productivity tools using the Claude Agent SDK. The agent helps engineers explore unfamiliar codebases, understand legacy systems, generate boilerplate code, and automate repetitive tasks. It uses the built-in tools (Read, Write, Bash, Grep, Glob) and integrates with Model Context Protocol (MCP) servers. An engineer submits two requests: Request A: “Rename the getUserData function to fetchUserProfile everywhere it’s used.” Request B: “Improve error handling throughout the data processing module—add try/catch blocks, meaningful error messages, and ensure failures don’t silently corrupt data.” For which request does specifying an explicit multi-phase workflow (such as analyze → propose → implement with review) most improve outcome quality?

- **A.** Both requests benefit equally
- ✅ **B.** Request B, the error handling task
- **C.** Request A, the function rename task
- **D.** Neither request benefits significantly

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Request B, the error handling task

Cải thiện error handling nhiều nơi là yêu cầu mở có đánh đổi về hợp đồng lỗi và toàn vẹn dữ liệu. Luồng analyze → propose → implement cho phép hiểu các đường lỗi và duyệt phương án trước sửa; đổi tên hàm đã xác định rõ hơn nên ít cần quy trình này hơn.

#### Vì sao các phương án khác không phù hợp?

- **Neither request benefits significantly**: Hai việc không cùng mức mơ hồ; error handling hưởng lợi đáng kể từ phân tích và duyệt.
- **Request A, the function rename task**: Đổi tên có phạm vi rõ hơn và không phải tình huống nhiều quyết định được hỏi.
- **Both requests benefit equally**: Cả hai có thể cần kiểm tra nhưng không hưởng lợi ngang nhau từ nhiều pha.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Request B, request benefits significantly, Request A, requests benefit equally[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q184 · single choice · — not answered

You are building developer productivity tools using the Claude Agent SDK. The agent helps engineers explore unfamiliar codebases, understand legacy systems, generate boilerplate code, and automate repetitive tasks. It uses the built-in tools (Read, Write, Bash, Grep, Glob) and integrates with Model Context Protocol (MCP) servers. An engineer who just joined the team asks the agent to help them understand the authentication and authorization architecture before making security improvements. The codebase has 800+ files across multiple services. What exploration strategy will most effectively build understanding, given Claude built-in tools and context limits?

- **A.** Read any CLAUDE.md and README files first, then ask the engineer to specify which 10-15 files are most important for understanding the auth system.
- ✅ **B.** Use Grep to find authentication entry points, read those files, then follow imports and function calls to map the auth flow incrementally.
- **C.** Launch parallel subagents to explore different services simultaneously, then synthesize their findings into an architectural overview.
- **D.** Read all files containing "auth", "login", "permission", or "token" in their content or filename.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use Grep to find authentication entry points, read those files, then follow imports and function calls to map the auth flow incrementally.

Nội dung được khóa nguồn chọn: Use Grep to find authentication entry points, read those files, then follow imports and function calls to map the auth flow incrementally.. 800+ files và context limits (nhiều file, ngữ cảnh hữu hạn) cần khám phá theo luồng có căn cứ. Tìm entry point auth rồi đọc và lần theo import/call cho phép xây bản đồ tăng dần, thay vì đưa mọi file có chữ token vào context.

#### Vì sao các phương án khác không phù hợp?

- **Read all files containing "auth", "login", "permission", or "token" in their content or filename.**: Read all files containing "auth", "login", "permission", or "token" in their content or filename. — Từ khóa rộng đưa cả log, test hoặc code không liên quan vào context và chưa sắp thành luồng xác thực.
- **Launch parallel subagents to explore different services simultaneously, then synthesize their findings into an architectural overview.**: Launch parallel subagents to explore different services simultaneously, then synthesize their findings into an architectural overview. — Song song theo service có thể hữu ích khi ranh giới rõ, nhưng chưa xác định luồng liên service có thể tạo các mô tả rời rạc.
- **Read any CLAUDE.md and README files first, then ask the engineer to specify which 10-15 files are most important for understanding the auth system.**: Read any CLAUDE.md and README files first, then ask the engineer to specify which 10-15 files are most important for understanding the auth system. — Đọc docs hữu ích nhưng yêu cầu người mới chọn file quan trọng đẩy công việc khám phá về người chưa biết hệ thống.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Use Grep, all files containing, different services simultaneously, CLAUDE, README[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q185 · single choice · — not answered

You are building developer productivity tools using the Claude Agent SDK. The agent helps engineers explore unfamiliar codebases, understand legacy systems, generate boilerplate code, and automate repetitive tasks. It uses the built-in tools (Read, Write, Bash, Grep, Glob) and integrates with Model Context Protocol (MCP) servers. Your code review assistant needs to analyze pull requests and provide feedback on three aspects: code style compliance, potential security issues, and documentation completeness. Each aspect requires reading files, running analysis tools, and generating a report section. The review process follows the same three-step workflow for every PR. Which task decomposition pattern is most appropriate for this workflow?

- **A.** Routing—classify each PR by type (feature, bugfix, refactor) first, then route to different review prompts optimized for that category.
- **B.** Single comprehensive prompt—include all three instructions in one prompt and let the model handle all three aspects simultaneously.
- ✅ **C.** Prompt chaining—break the review into sequential steps where each aspect (style, security, documentation) is analyzed separately, with outputs combined in a final synthesis step.
- **D.** Orchestrator-workers—have a central LLM analyze each PR to dynamically determine which checks are needed, then delegate to specialized worker LLMs for each identified subtask.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Prompt chaining—break the review into sequential steps where each aspect (style, security, documentation) is analyzed separately, with outputs combined in a final synthesis step.

Ba khía cạnh review và trình tự đã biết trước cho mọi PR, nên chia thành các bước chuyên biệt rồi synthesis là cấu trúc phù hợp. Không cần model tự phát minh các nhánh công việc cho một workflow cố định.

#### Vì sao các phương án khác không phù hợp?

- **Single comprehensive prompt—include all three instructions in one prompt and let the model handle all three aspects simultaneously.**: Một prompt dồn ba mục tiêu giảm khả năng kiểm tra độc lập từng khía cạnh.
- **Orchestrator-workers—have a central LLM analyze each PR to dynamically determine which checks are needed, then delegate to specialized worker LLMs for each identified subtask.**: Orchestrator-workers hữu ích khi subtasks chưa biết trước, trái workflow cố định này.
- **Routing—classify each PR by type (feature, bugfix, refactor) first, then route to different review prompts optimized for that category.**: Routing chọn một loại nhánh, trong khi mỗi PR cần cả ba khía cạnh.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**review into sequential, PR, three aspects simultaneously, LLM, LLMs[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q186 · single choice · — not answered

You are building developer-productivity tools using the Claude Agent SDK. The agent helps engineers explore unfamiliar codebases, understand legacy systems, generate boilerplate code, and automate repetitive tasks. It uses the built-in tools—Read, Write, Bash, Grep, and Glob—and integrates with Model Context Protocol (MCP) servers. Engineers frequently ask the agent to cross-reference code changes with Jira tickets during reviews—checking ticket descriptions, acceptance criteria, and recent comments. This currently requires manually copying and pasting content into conversations. The team wants the agent to access this standard Jira ticket data directly. What is the most effective approach?

- **A.** Build a custom MCP server wrapping Jira’s API with tools designed specifically for this team’s code-review workflow.
- ✅ **B.** Integrate an existing Jira MCP server that exposes tickets, comments, and metadata through discoverable tool interfaces.
- **C.** Use the Bash tool with curl to call Jira’s REST API, including authentication headers and parsing JSON responses inline.
- **D.** Export Jira tickets to Markdown files in the repository that the agent accesses using the Read tool.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Integrate an existing Jira MCP server that exposes tickets, comments, and metadata through discoverable tool interfaces.

Đề cần dữ liệu Jira chuẩn, không nêu workflow đặc thù thiếu trong tích hợp sẵn có. MCP server Jira hiện có cung cấp tool khám phá được cho ticket, comment và metadata, loại thao tác chép tay và tránh tự duy trì wrapper không cần thiết.

#### Vì sao các phương án khác không phù hợp?

- **Use the Bash tool with curl to call Jira’s REST API, including authentication headers and parsing JSON responses inline.**: curl có thể truy cập nhưng đòi quản lý auth và parse thủ công trong từng luồng.
- **Build a custom MCP server wrapping Jira’s API with tools designed specifically for this team’s code-review workflow.**: Server tùy chỉnh có ích khi có khoảng trống, nhưng đề chưa nêu nhu cầu đó.
- **Export Jira tickets to Markdown files in the repository that the agent accesses using the Read tool.**: Export file dễ cũ và vẫn cần đồng bộ nội dung bên ngoài.

**Tham khảo:**

- [Connect to external tools with MCP](https://code.claude.com/docs/en/agent-sdk/mcp)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Jira MCP, MCP, REST API, JSON, API, Export Jira[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q187 · single choice · — not answered

You are building developer-productivity tools using the Claude Agent SDK. The agent helps engineers explore unfamiliar codebases, understand legacy systems, generate boilerplate code, and automate repetitive tasks. It uses the built-in tools—Read, Write, Bash, Grep, and Glob—and integrates with Model Context Protocol (MCP) servers. Your productivity agent connects to three MCP servers: an issue tracker with search_issues , get_issue , and create_comment ; a documentation wiki with search_docs , get_page , and list_spaces ; and a database explorer with run_query , get_schema , and list_databases . For cross-system questions such as, “Which database tables are affected by the authentication refactor in PROJ-1234?”, the agent makes eight to ten sequential exploratory calls, lacks visibility into each server’s available content, and exhausts context before completing complex investigations. What architectural change best leverages MCP capabilities to address these problems?

- **A.** Consolidate all three systems into one unified MCP server with cross-referencing capabilities.
- ✅ **B.** Expose each server’s content catalog as MCP resources, including issue summaries, documentation hierarchies, and database schemas.
- **C.** Add an orchestrator that routes each question to one server based on keywords.
- **D.** Add a prepare_investigation tool to each server that accepts a natural-language question and returns relevant summaries.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Expose each server’s content catalog as MCP resources, including issue summaries, documentation hierarchies, and database schemas.

Đại lý đang khám phá mù vì không thấy danh mục nội dung. MCP resources có thể cung cấp cấu trúc wiki, tóm tắt issue và schema database làm bản đồ tham chiếu để host chọn nạp phần liên quan, giảm các lời gọi dò tìm.

#### Vì sao các phương án khác không phù hợp?

- **Add a prepare_investigation tool to each server that accepts a natural-language question and returns relevant summaries.**: Tool tóm tắt riêng từng server vẫn che danh mục và có thể bỏ chi tiết liên kết chéo.
- **Consolidate all three systems into one unified MCP server with cross-referencing capabilities.**: Gộp server tốn công và không tự cung cấp bản đồ nội dung còn thiếu.
- **Add an orchestrator that routes each question to one server based on keywords.**: Chọn một server theo từ khóa không phục vụ câu hỏi liên quan cả ba hệ thống.

**Cần xem lại:** Resources do host quản lý; việc công bố resource không tự khiến model nhìn thấy hay tự đọc toàn bộ nội dung.

**Tham khảo:**

- [MCP resources specification](https://modelcontextprotocol.io/specification/2025-06-18/server/resources)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**MCP, prepare_investigation tool, one server based[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q188 · single choice · — not answered

You are designing an MCP interface for a backend system. When should you choose to implement an MCP Resource instead of an MCP Tool?

- **A.** When you need to execute bash commands on the local machine.
- **B.** When you need the model to execute side-effects, such as updating a database record.
- ✅ **C.** When you want to expose a static content catalog or documentation that can be fetched to provide context without requiring exploratory tool calls.
- **D.** When you need to provide pre-built conversation templates.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** When you want to expose a static content catalog or documentation that can be fetched to provide context without requiring exploratory tool calls.

Nội dung được khóa nguồn chọn: When you want to expose a static content catalog or documentation that can be fetched to provide context without requiring exploratory tool calls.. Expose content for context (cấp nội dung làm ngữ cảnh) phù hợp MCP Resource: host đọc nội dung được định danh bằng URI rồi đưa vào ngữ cảnh. Resource không phải lời hứa mọi nội dung đều tĩnh; điểm phân biệt là giao diện cung cấp dữ liệu, thay vì lệnh thực hiện tác vụ.

#### Vì sao các phương án khác không phù hợp?

- **When you need the model to execute side-effects, such as updating a database record.**: When you need the model to execute side-effects, such as updating a database record. — Cập nhật bản ghi là thao tác có tác dụng phụ, phù hợp giao diện Tool hơn một Resource đọc nội dung.
- **When you need to provide pre-built conversation templates.**: When you need to provide pre-built conversation templates. — Mẫu hội thoại dựng sẵn thuộc khái niệm MCP Prompt, không phải Resource chỉ vì có văn bản.
- **When you need to execute bash commands on the local machine.**: When you need to execute bash commands on the local machine. — Chạy bash là thực thi một thao tác; một Resource không phải giao diện tổng quát để chạy lệnh.

**Tham khảo:**

- [MCP resources specification](https://modelcontextprotocol.io/specification/2025-06-18/server/resources)
- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**requiring exploratory tool, MCP Resource, execute side-effects, pre-built conversation templates, execute bash commands[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q189 · single choice · — not answered

You are designing an MCP tool to look up customer orders. Which approach to tool descriptions is recommended to ensure reliable tool selection by Claude?

- **A.** Use the description solely to list the required JSON properties.
- **B.** Leave the description blank and rely on Claude's semantic understanding of the tool's name.
- ✅ **C.** Include the input format, example queries, edge cases, and boundaries explaining when to use it versus similar tools.
- **D.** Keep the description under 10 words to save context window tokens.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Include the input format, example queries, edge cases, and boundaries explaining when to use it versus similar tools.

Nội dung được khóa nguồn chọn: Include the input format, example queries, edge cases, and boundaries explaining when to use it versus similar tools.. Reliable tool selection (chọn công cụ đáng tin) cần mô tả khi nào dùng, dữ liệu vào và ranh giới với các công cụ gần nghĩa. Với order lookup, ví dụ và edge case giúp model tránh dùng nó như công cụ sửa đơn hoặc tra khách hàng không đúng định danh.

#### Vì sao các phương án khác không phù hợp?

- **Keep the description under 10 words to save context window tokens.**: Keep the description under 10 words to save context window tokens. — Giới hạn mười từ tùy ý có thể bỏ chính điều kiện phân biệt công cụ mà model cần.
- **Use the description solely to list the required JSON properties.**: Use the description solely to list the required JSON properties. — Schema mô tả hình dạng input nhưng chỉ liệt kê thuộc tính không giải thích mục đích và khi không nên dùng.
- **Leave the description blank and rely on Claude's semantic understanding of the tool's name.**: Leave the description blank and rely on Claude's semantic understanding of the tool's name. — Tên ngắn không chứa đủ giới hạn nghiệp vụ hoặc định dạng tham số, nên để trống mô tả làm tăng suy đoán.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**boundaries explaining, Reliable tool selection, context window tokens, JSON, s semantic understanding[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q190 · single choice · — not answered

You are integrating Claude Code into a Continuous Integration (Cl) pipeline to run automated security analysis. Which flag combination must be used to ensure the automated job runs without hanging and produces machine-parseable output?

- ✅ **A.** claude -p "Analyze this PR" --output-format json --json-schema
- **B.** claude --batch "Analyze this PR"
- **C.** claude --ci-mode "Analyze this PR" --format structured
- **D.** CLAUDE_HEADLESS=true claude "Analyze this PR"

**Answer:** A

<details><summary>Explanation</summary>

#### Tóm tắt đáp án đúng

- **`claude -p "Analyze this PR" --output-format json --json-schema`** — `-p` chạy prompt mà không mở phiên trò chuyện tương tác. `--output-format json` trả về JSON để bước tiếp theo trong CI pipeline có thể đọc tự động. Nếu bước đó cần kết quả có các trường và kiểu dữ liệu cụ thể, hãy truyền một JSON Schema hợp lệ sau `--json-schema`.

#### Giải thích các phương án sai

- **`claude --batch "Analyze this PR"`** — `--batch` không phải flag được tài liệu Claude Code CLI mô tả để chạy một prompt tự động. Lệnh này cũng không chỉ định JSON làm định dạng đầu ra.
- **`CLAUDE_HEADLESS=true claude "Analyze this PR"`** — `CLAUDE_HEADLESS=true` không phải cách được tài liệu Claude Code mô tả để bật print mode. Lệnh này cũng không yêu cầu kết quả JSON.
- **`claude --ci-mode "Analyze this PR" --format structured`** — `--ci-mode` và `--format structured` không phải các flag được tài liệu Claude Code CLI mô tả cho cách chạy và định dạng đầu ra này.

#### Từ khóa

- **machine-parseable output** — Kết quả có định dạng mà chương trình có thể đọc để lấy các trường cần thiết.
- **`--output-format json`** — Trả kết quả và thông tin về lần chạy dưới dạng JSON.
- **print mode** — Chế độ do `-p` bật để Claude Code xử lý prompt mà không mở phiên trò chuyện tương tác.
- **JSON Schema** — Quy định các trường và kiểu dữ liệu của kết quả có cấu trúc. Khi có kết quả hợp lệ theo schema, Claude Code đặt kết quả đó trong `structured_output`.

#### Khuyến nghị

Dùng `-p` và `--output-format json` khi CI pipeline chỉ cần đọc JSON. Nếu bước tiếp theo cần các trường cố định, truyền JSON Schema hợp lệ cho `--json-schema` và kiểm tra `structured_output` trước khi sử dụng. Đặt thời gian chờ tối đa cho CI job nếu lần chạy cần kết thúc trong một khoảng thời gian nhất định.

#### Tài liệu tham khảo

- [CLI reference](https://code.claude.com/docs/en/cli-reference#cli-flags)
- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless#get-structured-output)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q191 · single choice · — not answered

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives. A developer uses Claude Code to refactor a function during a development session. Before committing, the developer asks the same Claude session to review the code for issues. Later, a separate automated CI review catches several bugs that the same-session review missed. What best explains this discrepancy?

- **A.** The CI review must have used a more specific prompt, while the developer’s review request was too general.
- **B.** The session’s context window necessarily became full, leaving insufficient capacity for meaningful review.
- **C.** The CI environment can access the full repository, while a local Claude Code session can access only the current file.
- ✅ **D.** Claude retains the implementation context and prior decisions in the session, making it less likely to challenge assumptions underlying its own changes.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Claude retains the implementation context and prior decisions in the session, making it less likely to challenge assumptions underlying its own changes.

Cùng session còn mang các giả định và lý do của lần triển khai, nên review dễ xác nhận quyết định cũ thay vì phản biện độc lập. Một ngữ cảnh review mới giảm sự neo vào cách làm trước; đây là cách giải thích phù hợp, không phải bằng chứng mọi self-review đều thất bại.

#### Vì sao các phương án khác không phù hợp?

- **The session’s context window necessarily became full, leaving insufficient capacity for meaningful review.**: Đề không cung cấp số token chứng minh context đã đầy.
- **The CI review must have used a more specific prompt, while the developer’s review request was too general.**: Không có bằng chứng CI chắc chắn dùng prompt cụ thể hơn.
- **The CI environment can access the full repository, while a local Claude Code session can access only the current file.**: Claude Code cục bộ có thể đọc repository, không chỉ một file.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**challenge assumptions underlying, leaving insufficient capacity, The CI, CI, Claude Code[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q192 · single choice · — not answered

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives. During initial testing of the automated review pipeline, you notice that reviews on large pull requests containing more than 50 changed files sometimes take over 20 minutes and cost $8–$12 per run because of extensive agentic loops. Claude reads files, runs analysis tools, and iterates many times. Your team needs each invocation to abort once it reaches both a fixed iteration count and a fixed dollar amount, enforced by Claude Code itself rather than by the surrounding job runner. Which configuration change directly enforces both per-invocation caps?

- **A.** Set timeout-minutes: 5 on the GitHub Actions job step and monitor per-run costs through the Anthropic Console usage dashboard.
- ✅ **B.** Add --max-turns 10 --max-budget-usd 2.00 to the claude -p invocation to cap iterations and spending.
- **C.** Switch the --model flag to a smaller, less expensive model so each iteration uses fewer tokens and has a lower per-call cost.
- **D.** Set --permission-mode dontAsk to automatically deny tool-permission requests not included in the explicitly allowed set.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add --max-turns 10 --max-budget-usd 2.00 to the claude -p invocation to cap iterations and spending.

Hai flag giới hạn hai đại lượng khác nhau: --max-turns chặn số lượt và --max-budget-usd dừng khi ước tính chi phí chạm ngưỡng. Chúng là giới hạn của Claude Code trong print mode; chi phí có thể vượt nhẹ nên không nên giảng thành trần hóa đơn tuyệt đối.

#### Vì sao các phương án khác không phù hợp?

- **Switch the --model flag to a smaller, less expensive model so each iteration uses fewer tokens and has a lower per-call cost.**: Model rẻ hơn giảm chi phí mỗi lần nhưng không giới hạn số vòng.
- **Set timeout-minutes: 5 on the GitHub Actions job step and monitor per-run costs through the Anthropic Console usage dashboard.**: Timeout runner giới hạn thời gian, không phải hai giới hạn nội tại được yêu cầu.
- **Set --permission-mode dontAsk to automatically deny tool-permission requests not included in the explicitly allowed set.**: dontAsk quản lý cấp quyền, không đặt ngân sách hay số lượt.

**Cần xem lại:** Nguồn dùng “both” dễ hiểu là chỉ dừng khi đồng thời chạm cả hai; thực tế mỗi ngưỡng là điều kiện dừng riêng, và ngân sách dùng ước tính có thể vượt.

**Tham khảo:**

- [CLI reference](https://code.claude.com/docs/en/cli-reference)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**max-budget-usd 2.00, Claude Code, less expensive model, GitHub Actions, Anthropic Console, automatically deny tool-permission[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q193 · single choice · — not answered

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives. The automated review consistently flags patterns your team uses intentionally - force-unwrapping optionals in test files, using large coordinator classes that follow your established architecture, and importing internally-maintained modules marked as deprecated in the public SDK. Developers are dismissing roughly 30% of all findings as project-specific false positives. Which approach prevents the model from generating these findings in the first place by supplying the project's conventions as persistent context on every review?

- **A.** Configure the review to analyze only the changed lines in the diff without surrounding file context, reducing the amount of code the model evaluates per review.
- **B.** Have developers add inline suppress-comments at flagged lines and preprocess diffs to exclude suppressed lines before sending code to the model.
- ✅ **C.** Document the team's accepted patterns and intentional conventions in the project's CLAUDE.md file so the model receives this context during every review.
- **D.** Build post-processing keyword filters that suppress findings containing terms like "force unwrap," "large class," or "deprecated import" before results reach developers.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Document the team's accepted patterns and intentional conventions in the project's CLAUDE.md file so the model receives this context during every review.

Nội dung được khóa nguồn chọn: Document the team's accepted patterns and intentional conventions in the project's CLAUDE.md file so the model receives this context during every review.. Persistent context on every review (ngữ cảnh bền vững mỗi lần review) cần chứa quy ước dự án trước khi model sinh nhận xét. CLAUDE.md ghi rõ các mẫu có chủ đích giúp phân biệt ngoại lệ hợp lệ với anti-pattern thật; workflow/API tùy biến phải bảo đảm file thực sự được nạp.

#### Vì sao các phương án khác không phù hợp?

- **Have developers add inline suppress-comments at flagged lines and preprocess diffs to exclude suppressed lines before sending code to the model.**: Have developers add inline suppress-comments at flagged lines and preprocess diffs to exclude suppressed lines before sending code to the model. — Suppress comment có thể chặn từng dòng nhưng không cấp quy ước chung để tránh sinh lỗi tương tự ở nơi mới.
- **Build post-processing keyword filters that suppress findings containing terms like "force unwrap," "large class," or "deprecated import" before results reach developers.**: Build post-processing keyword filters that suppress findings containing terms like "force unwrap," "large class," or "deprecated import" before results reach developers. — Lọc từ khóa sau sinh vừa không đáp ứng prevents generation vừa dễ che bug thật có cùng từ.
- **Configure the review to analyze only the changed lines in the diff without surrounding file context, reducing the amount of code the model evaluates per review.**: Configure the review to analyze only the changed lines in the diff without surrounding file context, reducing the amount of code the model evaluates per review. — Bỏ context xung quanh làm reviewer càng khó hiểu vì sao pattern có chủ đích.

**Tham khảo:**

- [How Claude remembers your project](https://code.claude.com/docs/en/memory)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**CLAUDE, add inline suppress-comments, post-processing keyword filters, surrounding file context[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q194 · single choice · — not answered

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives. Your automated code review is missing genuine bugs in pull requests. Investigation reveals that your review prompt includes the instruction: "Only flag critical issues that would definitely cause production failures. Ignore minor concerns and anything you're uncertain about." Developers confirm that some missed bugs are real logic errors the model investigated but chose not to report. The team requires that review output remain structured (each finding tagged with metadata) and actionable. Which prompt change both removes the cause of the suppressed findings and preserves structured, tagged output for downstream filtering?

- ✅ **A.** Instruct the model to report all findings with a confidence level and severity tag, deferring filtering to a downstream step.
- **B.** Add a second review pass that re-reads the diff using the same prompt, looking for anything the first pass may have missed.
- **C.** Remove all severity-related instructions from the prompt and let the model use its default judgment about what to report.
- **D.** Enable extended thinking and instruct the model to reason step-by-step about each code change before producing its review.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Instruct the model to report all findings with a confidence level and severity tag, deferring filtering to a downstream step.

Nội dung được khóa nguồn chọn: Instruct the model to report all findings with a confidence level and severity tag, deferring filtering to a downstream step.. Ignore anything uncertain (bỏ mọi thứ chưa chắc) đang chủ động làm mất finding thật. Báo finding kèm confidence và severity giữ thông tin có cấu trúc để downstream lọc theo yêu cầu; các mức tự báo cần được kiểm thử thay vì coi là xác suất chuẩn.

#### Vì sao các phương án khác không phù hợp?

- **Add a second review pass that re-reads the diff using the same prompt, looking for anything the first pass may have missed.**: Add a second review pass that re-reads the diff using the same prompt, looking for anything the first pass may have missed. — Lặp cùng prompt vẫn giữ lệnh bỏ finding chưa chắc, nên tái hiện cùng nguyên nhân.
- **Enable extended thinking and instruct the model to reason step-by-step about each code change before producing its review.**: Enable extended thinking and instruct the model to reason step-by-step about each code change before producing its review. — Suy luận nhiều hơn không gỡ quy tắc cấm báo mà model đang tuân theo.
- **Remove all severity-related instructions from the prompt and let the model use its default judgment about what to report.**: Remove all severity-related instructions from the prompt and let the model use its default judgment about what to report. — Bỏ toàn bộ hướng dẫn severity làm mất metadata và tiêu chí cần cho bước lọc downstream.

**Tham khảo:**

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**report all findings, downstream, second review pass, reason step-by-step about, all severity-related instructions[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q195 · single choice · — not answered

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives. Your automated review generates many findings per PR, but developer feedback shows roughly half are dismissed as "not worth addressing." Analysis reveals dismissed findings are often technically accurate but involve minor style preferences or patterns acceptable in your codebase. Before adding infrastructure complexity, what prompt design change would most effectively reduce dismissals while maintaining detection of genuine issues?

- **A.** Append instructions to "only report findings you are highly confident are genuine problems"
- ✅ **B.** Add explicit criteria defining which issues to report (bugs, security) versus skip (minor style, local patterns)
- **C.** Implement a secondary classification model that filters Claude's findings based on predicted developer acceptance
- **D.** Add instructions asking Claude to rate each finding's confidence (1-10) and only include findings rated 8 or higher

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add explicit criteria defining which issues to report (bugs, security) versus skip (minor style, local patterns)

Nội dung được khóa nguồn chọn: Add explicit criteria defining which issues to report (bugs, security) versus skip (minor style, local patterns). Dismissed but technically accurate (đúng kỹ thuật nhưng không đáng sửa) cho thấy tiêu chí báo cáo chưa đúng mục tiêu. Nêu rõ bug/security cần báo và style/local conventions cần bỏ làm thay đổi quyết định tại lúc sinh finding, trước khi thêm hệ thống lọc phức tạp.

#### Vì sao các phương án khác không phù hợp?

- **Add instructions asking Claude to rate each finding's confidence (1-10) and only include findings rated 8 or higher**: Add instructions asking Claude to rate each finding's confidence (1-10) and only include findings rated 8 or higher — Điểm tin cậy không phân biệt một nhận xét đúng nhưng vụn vặt với bug có tác động.
- **Append instructions to "only report findings you are highly confident are genuine problems"**: Append instructions to "only report findings you are highly confident are genuine problems" — Highly confident vẫn mơ hồ về loại vấn đề và tác động, nên model có thể rất chắc một lỗi style không quan trọng.
- **Implement a secondary classification model that filters Claude's findings based on predicted developer acceptance**: Implement a secondary classification model that filters Claude's findings based on predicted developer acceptance — Model lọc thứ hai tăng độ phức tạp dù nguyên nhân là thiếu tiêu chí có thể sửa ngay trong prompt.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**explicit criteria defining, technically accurate, instructions asking Claude, Append instructions, secondary classification model[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q196 · single choice · — not answered

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives. Your automated review jobs take 18 seconds to initialize before Claude begins analyzing code. Profiling reveals that the delay results from automatically discovering hooks, MCP servers, plugins, skills, and multiple nested CLAUDE.md files throughout the monorepo. You need to reduce startup time while ensuring reviews still enforce the coding standards documented in the root- level CLAUDE.md file. What is the most effective approach?

- **A.** Replace the default prompt using --system-prompt-file ./CLAUDE.md, which bypasses default prompt assembly and loads only the project rules.
- ✅ **B.** Run in --bare mode and pass --append-system-prompt-file ./CLAUDE.md to load the required project standards explicitly while skipping automatic discovery.
- **C.** Run in --bare mode and repeat all review criteria directly in the -p prompt for every invocation.
- **D.** Keep the default initialization and add --exclude-dynamic-system-prompt-sections to improve prompt-cache reuse across CI runners.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Run in --bare mode and pass --append-system-prompt-file ./CLAUDE.md to load the required project standards explicitly while skipping automatic discovery.

Chậm ở auto-discovery nên --bare loại bỏ quá trình đó. Vì bare cũng bỏ tự nạp CLAUDE.md, --append-system-prompt-file ./CLAUDE.md đưa lại đúng tiêu chuẩn gốc mà đề yêu cầu, giữ nguồn quy tắc trong file thay vì lặp thủ công.

#### Vì sao các phương án khác không phù hợp?

- **Replace the default prompt using --system-prompt-file ./CLAUDE.md, which bypasses default prompt assembly and loads only the project rules.**: Thay system prompt không phải cơ chế bỏ toàn bộ discovery được nêu.
- **Run in --bare mode and repeat all review criteria directly in the -p prompt for every invocation.**: Lặp tiêu chí trong mỗi prompt dễ lệch file tiêu chuẩn và tăng bảo trì.
- **Keep the default initialization and add --exclude-dynamic-system-prompt-sections to improve prompt-cache reuse across CI runners.**: Tái dùng cache prompt không loại bỏ bước khởi tạo đang mất 18 giây.

**Tham khảo:**

- [CLI reference](https://code.claude.com/docs/en/cli-reference)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**CLAUDE, review criteria directly, CI[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q197 · single choice · — not answered

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives. Your CI pipeline performs security-focused code reviews on approximately 50 PRs daily, currently costing $150/day using the synchronous API. Reviews are non-blocking - developers merge after tests pass and address findings in follow-up commits. You're evaluating the Message Batches API for its 50% cost reduction. What factor most determines whether batch processing is appropriate for this use case?

- **A.** Whether you can structure each review as a single request without multi-turn refinement.
- ✅ **B.** Whether review feedback arriving up to 24 hours after PR creation remains actionable.
- **C.** Whether reducing per-review latency from 30-60 seconds to near-instant matters for your workflow.
- **D.** Whether your result processing can handle reviews arriving in a different order than submitted.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Whether review feedback arriving up to 24 hours after PR creation remains actionable.

Nội dung được khóa nguồn chọn: Whether review feedback arriving up to 24 hours after PR creation remains actionable.. Reviews are non-blocking (review không chặn merge) chỉ làm batch khả thi nếu phản hồi đến muộn vẫn sửa được vấn đề có giá trị. Cửa sổ xử lý tới 24 giờ là điều kiện quyết định; mức giảm đơn giá không bù được phản hồi hết tác dụng.

#### Vì sao các phương án khác không phù hợp?

- **Whether your result processing can handle reviews arriving in a different order than submitted.**: Whether your result processing can handle reviews arriving in a different order than submitted. — Thứ tự trả về là việc triển khai có thể xử lý bằng custom_id, không phải câu hỏi chính về giá trị của phản hồi trễ.
- **Whether you can structure each review as a single request without multi-turn refinement.**: Whether you can structure each review as a single request without multi-turn refinement. — Có thể đóng gói một review thành request là điều kiện kỹ thuật, nhưng không quyết định việc chờ tới ngày sau có chấp nhận được.
- **Whether reducing per-review latency from 30-60 seconds to near-instant matters for your workflow.**: Whether reducing per-review latency from 30-60 seconds to near-instant matters for your workflow. — Batch không hứa phản hồi gần tức thì; tiêu chí này ngược với luồng bất đồng bộ.

**Tham khảo:**

- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**PR, non-blocking, handle reviews arriving, multi-turn refinement, Whether reducing per-review[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q198 · single choice · — not answered

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. 

The system runs automated code reviews, generates test cases, and provides feedback on pull requests. 

You need to design prompts that provide actionable feedback and minimize false positives. 

Your pipeline includes a release-notes generation step that classifies and summarizes approximately 200 commits at the end of each weekly release cycle. 

Each commit is currently sent as a separate Messages API request using a Sonnet-tier Claude model. 

The release notes are not needed until the following morning, providing approximately 12 hours of acceptable latency.

Your team must reduce the per-token API cost while retaining the same model, prompts, and output quality.

Which approach satisfies all these constraints?

- **A.** Concatenate all 200 commit messages into one Messages API request because reducing the number of requests always reduces token costs.
- **B.** Issue the 200 Messages API requests concurrently because parallel execution reduces the per-token price.
- **C.** Replace the Sonnet-tier model with a Haiku-tier model to obtain a lower per-token price.
- ✅ **D.** Submit the 200 requests through the Message Batches API with unique custom_id values and retrieve the results after the batch finishes.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Submit the 200 requests through the Message Batches API with unique custom_id values and retrieve the results after the batch finishes.

Message Batches xử lý cùng các yêu cầu Messages độc lập với cùng mô hình và prompt với mức giảm giá token 50% theo tài liệu; custom_id nối kết quả với commit. Nó phù hợp ghi chú phát hành chấp nhận trễ, nhưng dịch vụ cho phép tới 24 giờ nên không bảo đảm hạn 12 giờ đã nêu.

#### Vì sao các phương án khác không phù hợp?

- **Issue the 200 Messages API requests concurrently because parallel execution reduces the per-token price.**: Chạy đồng thời có thể giảm thời gian thực nhưng không đổi đơn giá token Messages tiêu chuẩn.
- **Concatenate all 200 commit messages into one Messages API request because reducing the number of requests always reduces token costs.**: Gộp đầu vào thay đổi cấu trúc prompt/nhiệm vụ và không luôn giảm token hay giữ hành vi đầu ra độc lập.
- **Replace the Sonnet-tier model with a Haiku-tier model to obtain a lower per-token price.**: Thay bằng Haiku đổi mô hình bắt buộc và không thể giả định cùng chất lượng đầu ra.

**Ghi chú review:** Giá batch đáp ứng mục tiêu chi phí, nhưng không lựa chọn nào bảo đảm vừa giữ nguyên yêu cầu vừa hoàn tất cứng trong 12 giờ khi cửa sổ tài liệu là 24 giờ.

**Tham khảo:**

- [Message Batches](%5C%22https%3A//platform.claude.com/docs/en/build-with-claude/batch-processing%5C%22)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Message Batches API, Message Batches, Messages API, lower per-token price[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q199 · single choice · — not answered

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives. Your pipeline reviews every PR using a single API call with a static prompt containing the diff and full text of each changed file - unchanged files are not included. Reviews are posted asynchronously and don't block PR creation. Developers report that reviews consistently miss bugs involving cross-file interactions - for example, a PR renames a function's parameters but the review doesn't flag callers in unchanged files that still use the old argument order. Evaluation shows cross-file bugs account for 35% of production incidents from reviewed PRs. What is the most effective change to your review design?

- **A.** Add chain-of-thought instructions asking the model to list all external references in the diff, then reason step-by-step about how each change might affect callers in other files.
- **B.** Use static analysis to build a dependency graph of changed code, then expand the prompt to include all files within two dependency hops of any changed file.
- **C.** Run parallel review passes per changed file with direct dependents included in each pass, then aggregate and deduplicate findings using a final summarization call.
- ✅ **D.** Redesign the review as a turn-limited agentic task where the model can read files and search the codebase via tools, following references to verify cross-file findings.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Redesign the review as a turn-limited agentic task where the model can read files and search the codebase via tools, following references to verify cross-file findings.

Nội dung được khóa nguồn chọn: Redesign the review as a turn-limited agentic task where the model can read files and search the codebase via tools, following references to verify cross-file findings.. Unchanged callers absent (thiếu caller không đổi) là thiếu bằng chứng mà prompt tĩnh không thể tự tạo. Agentic review có ngân sách lượt rõ được đọc và tìm kiếm theo các tham chiếu thực tế, nên có thể kiểm tra tác động ra ngoài diff khi cần.

#### Vì sao các phương án khác không phù hợp?

- **Run parallel review passes per changed file with direct dependents included in each pass, then aggregate and deduplicate findings using a final summarization call.**: Run parallel review passes per changed file with direct dependents included in each pass, then aggregate and deduplicate findings using a final summarization call. — Review theo file và dependents cố định vẫn có thể bỏ liên kết xa hoặc xung đột chỉ lộ ra khi ghép luồng dữ liệu.
- **Add chain-of-thought instructions asking the model to list all external references in the diff, then reason step-by-step about how each change might affect callers in other files.**: Add chain-of-thought instructions asking the model to list all external references in the diff, then reason step-by-step about how each change might affect callers in other files. — Yêu cầu suy luận từng bước không cung cấp mã các caller đang vắng mặt.
- **Use static analysis to build a dependency graph of changed code, then expand the prompt to include all files within two dependency hops of any changed file.**: Use static analysis to build a dependency graph of changed code, then expand the prompt to include all files within two dependency hops of any changed file. — Hai dependency hops là ranh giới tùy ý, có thể bỏ caller xa hoặc làm prompt phình vì file không liên quan.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**turn-limited agentic task where, changed file, chain-of-thought instructions asking[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q200 · single choice · — not answered

You are setting up a non-interactive automated code review pipeline using Claude Code. You want Claude to analyze a pulled Git diff (git diff) against the main branch and apply a custom set of code review instructions. However, you notice that when you run the pipeline, Claude only looks at the raw diff text itself and completely stops using its file-reading or code navigation tools. As a result, it fails to inspect the broader codebase repository context, which is critical because the diff modifies a core function called by many other external modules. Which change to the CLI invocation will cause Claude to read related files in the repository while still successfully applying your custom review instructions?

- ✅ **A.** Replace --system-prompt with --append-system-prompt so your review instructions are added to Claude Code's default prompt instead of overwriting the built-in guidance for using file-reading and code navigation tools.
- **B.** Remove --system-prompt entirely and place the review instructions in a CLAUDE.md file at the repo root, since --system-prompt is incompatible with tool use under -p.
- **C.** Stop piping the diff via stdin and instead embed the diff contents inside the prompt string, so Claude Code treats the invocation as an agentic session rather than a stream-processing one.
- **D.** Keep --system-prompt and add --allowedTools "Read, Glob, Grep" so that the non-interactive mode permits file system tools that it otherwise disables.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Replace --system-prompt with --append-system-prompt so your review instructions are added to Claude Code's default prompt instead of overwriting the built-in guidance for using file-reading and code navigation tools.

--system-prompt thay thế chỉ dẫn mặc định nên có thể mất hướng dẫn dùng công cụ điều hướng mã. --append-system-prompt bổ sung tiêu chí review và giữ nền tảng đó; đây là sửa nguyên nhân do thay prompt, không phải khẳng định mọi cấu hình có cùng lỗi.

#### Vì sao các phương án khác không phù hợp?

- **Keep --system-prompt and add --allowedTools "Read, Glob, Grep" so that the non-interactive mode permits file system tools that it otherwise disables.**: Chế độ -p không mặc định vô hiệu mọi công cụ filesystem.
- **Stop piping the diff via stdin and instead embed the diff contents inside the prompt string, so Claude Code treats the invocation as an agentic session rather than a stream-processing one.**: Đổi stdin thành chuỗi prompt không phục hồi chỉ dẫn mặc định bị thay.
- **Remove --system-prompt entirely and place the review instructions in a CLAUDE.md file at the repo root, since --system-prompt is incompatible with tool use under -p.**: CLAUDE.md có thể dùng, nhưng system prompt tùy chỉnh không vốn bất tương thích với tool.

**Tham khảo:**

- [CLI reference](https://code.claude.com/docs/en/cli-reference)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Claude Code, non-interactive mode permits, CLAUDE[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q201 · single choice · — not answered

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution. You're tasked with adding real-time updates to the application. This could be implemented using WebSockets, Server-Sent Events, or polling, each with different complexity, browser support, and infrastructure requirements. What's the most effective way to begin this task?

- **A.** Start direct execution with WebSockets, then refactor if infrastructure issues arise.
- **B.** Use direct execution with a prompt asking Claude to analyze all approaches and implement the one it determines is best.
- **C.** Use direct execution to implement polling first, then evaluate whether to upgrade to WebSockets later.
- ✅ **D.** Enter plan mode to explore the architecture, evaluate trade-offs, and present options for team approval before implementing.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Enter plan mode to explore the architecture, evaluate trade-offs, and present options for team approval before implementing.

Nội dung được khóa nguồn chọn: Enter plan mode to explore the architecture, evaluate trade-offs, and present options for team approval before implementing.. WebSockets, SSE và polling có đánh đổi kiến trúc chưa được chọn. Plan mode cho phép đọc hiện trạng và so sánh chi phí, độ phức tạp và tương thích trước khi nhóm quyết định; đây là vấn đề chọn hướng, chưa phải sửa một dòng đã rõ.

#### Vì sao các phương án khác không phù hợp?

- **Use direct execution with a prompt asking Claude to analyze all approaches and implement the one it determines is best.**: Use direct execution with a prompt asking Claude to analyze all approaches and implement the one it determines is best. — Yêu cầu tự chọn rồi triển khai chuyển quyết định sản phẩm và hạ tầng cho agent trước khi nhóm đánh giá.
- **Use direct execution to implement polling first, then evaluate whether to upgrade to WebSockets later.**: Use direct execution to implement polling first, then evaluate whether to upgrade to WebSockets later. — Bắt đầu polling vẫn là chọn kiến trúc trước khi cân nhắc yêu cầu; có thể gây sửa lại không cần thiết.
- **Start direct execution with WebSockets, then refactor if infrastructure issues arise.**: Start direct execution with WebSockets, then refactor if infrastructure issues arise. — WebSockets trước rồi refactor cũng bỏ qua bước so sánh tác động hạ tầng.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**approval before implementing, WebSockets, analyze all approaches[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q202 · single choice · — not answered

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution. Your team has connected a custom MCP server that provides DevOps workflow templates. The server exposes several MCP prompts (such as deploy_checklist and incident_response ) in addition to tools. How do these MCP prompts become accessible within Claude Code?

- **A.** They are automatically prepended to every conversation as additional system-level context, influencing Claude’s behavior throughout the session.
- **B.** They are added to Claude Code’s tool registry alongside the server’s tools, invoked automatically by the model when relevant to the task.
- ✅ **C.** They appear as slash commands (e.g., /mcp**servername**deploy_checklist ) that you can invoke, with arguments passed after the command name.
- **D.** They are surfaced as @ -mentionable resources alongside files, fetched and attached to your message when referenced.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** They appear as slash commands (e.g., /mcp__servername__deploy_checklist ) that you can invoke, with arguments passed after the command name.

MCP prompts là mẫu người dùng chủ động chọn, khác tool do model gọi và resource để đính kèm nội dung. Claude Code đưa chúng ra lệnh slash theo namespace server để người dùng truyền tham số lúc gọi.

#### Vì sao các phương án khác không phù hợp?

- **They are automatically prepended to every conversation as additional system-level context, influencing Claude’s behavior throughout the session.**: Prompt MCP không tự được chèn vào mọi hội thoại như system context.
- **They are added to Claude Code’s tool registry alongside the server’s tools, invoked automatically by the model when relevant to the task.**: Registry công cụ không biến mẫu prompt thành thao tác tool tự gọi.
- **They are surfaced as @ -mentionable resources alongside files, fetched and attached to your message when referenced.**: Cơ chế @ đính kèm dữ liệu thuộc resources, không phải prompt templates.

**Tham khảo:**

- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**MCP, Claude Code, additional system-level context, mentionable resources alongside[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q203 · single choice · — not answered

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution. Your team has three requirements for Claude Code's behavior in your project 1. Claude must never modify files in the db/migrations/ directory 2. Claude should prefer your custom logging module over console.log 3. All TypeScript files must be auto-formatted with Prettier after every edit All three are currently written as instructions in your project's CLAUDE.md. During a complex refactoring session, a developer discovers that Claude edited a migration file, violating requirement #1. How should you restructure these requirements across Claude Code's configuration mechanisms?

- **A.** Rewrite all three requirements in CLAUDE.md using stronger directive language and add few- shot examples that demonstrate Claude refusing to edit migration files and running Prettier after edits.
- **B.** Move all three requirements into .claude/rules/ as path-scoped rules: one targeting db/migrations/** that forbids editing those files, and others targeting **/*.ts for the logging convention and formatting instruction.
- ✅ **C.** Add Edit(./db/migrations/**) to permissions.deny in the project settings, keep the logging preference in CLAUDE.md, and add a PostToolUse hook on the Edit tool that runs Prettier on changed TypeScript files.
- **D.** Configure hooks for all three: a PreToolUse hook script that blocks Edit calls targeting db/migrations/,a PreToolUse hook script that adds logging convention context before edits, and a PostToolUse hook that runs Prettier after TypeScript edits.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add Edit(./db/migrations/**) to permissions.deny in the project settings, keep the logging preference in CLAUDE.md, and add a PostToolUse hook on the Edit tool that runs Prettier on changed TypeScript files.

Nội dung được khóa nguồn chọn: Add Edit(./db/migrations/**) to permissions.deny in the project settings, keep the logging preference in CLAUDE.md, and add a PostToolUse hook on the Edit tool that runs Prettier on changed TypeScript files.. Ba yêu cầu có bản chất khác nhau: không sửa migrations là ràng buộc quyền, logging là quy ước hướng dẫn, Prettier là bước tự động sau sửa. Lựa chọn theo khóa đặt mỗi yêu cầu vào đúng cơ chế. Tuy nhiên deny chỉ cho Edit chưa đủ chứng minh “never modify” nếu Write hoặc Bash vẫn có đường ghi; cần khóa các đường ghi tương ứng.

#### Vì sao các phương án khác không phù hợp?

- **Move all three requirements into .claude/rules/ as path-scoped rules: one targeting db/migrations/** that forbids editing those files, and others targeting **/*.ts for the logging convention and formatting instruction.**: Move all three requirements into .claude/rules/ as path-scoped rules: one targeting db/migrations/** that forbids editing those files, and others targeting **/*.ts for the logging convention and formatting instruction. — Quy tắc theo path vẫn là chỉ dẫn ngữ cảnh, không bảo đảm chặn ghi hay tự chạy formatter.
- **Rewrite all three requirements in CLAUDE.md using stronger directive language and add few- shot examples that demonstrate Claude refusing to edit migration files and running Prettier after edits.**: Rewrite all three requirements in CLAUDE.md using stronger directive language and add few- shot examples that demonstrate Claude refusing to edit migration files and running Prettier after edits. — Ngôn từ mạnh và few-shot không thay cơ chế chặn hoặc một lệnh formatter thực sự được chạy.
- **Configure hooks for all three: a PreToolUse hook script that blocks Edit calls targeting db/migrations/,a PreToolUse hook script that adds logging convention context before edits, and a PostToolUse hook that runs Prettier after TypeScript edits.**: Configure hooks for all three: a PreToolUse hook script that blocks Edit calls targeting db/migrations/,a PreToolUse hook script that adds logging convention context before edits, and a PostToolUse hook that runs Prettier after TypeScript edits. — Hooks có thể làm được nhưng đưa cả sở thích logging vào mã chặn phức tạp hơn cần thiết; nó cũng chỉ nêu Edit, chưa phủ mọi đường ghi.

**Cần xem lại:** Lựa chọn khóa chỉ deny Edit trong khi yêu cầu tuyệt đối never modify cần xét Write/Bash và môi trường thực thi. Cần làm rõ phạm vi bảo vệ, giữ nguyên khóa nguồn.

**Tham khảo:**

- [Configure permissions](https://code.claude.com/docs/en/permissions)
- [Hooks reference](https://code.claude.com/docs/en/hooks)
- [How Claude remembers your project](https://code.claude.com/docs/en/memory)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Add Edit, CLAUDE, PostToolUse, TypeScript, PreToolUse[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q204 · single choice · — not answered

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution. Your team wants Claude to follow a detailed code review checklist (8 items covering API changes, test coverage, documentation, security, etc.) when reviewing pull requests. The team also uses Claude extensively for other tasks: writing new features, debugging production issues, and generating documentation. Currently, developers paste the checklist at the start of each review session. Which approach best addresses this workflow need?

- **A.** Add the checklist to the project's CLAUDE.md file under a "Code Review" section.
- ✅ **B.** Create a /review slash command containing the checklist, invoked when starting reviews.
- **C.** Create a dedicated review subagent with the checklist embedded in its configuration.
- **D.** Configure plan mode as the default for code review sessions.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Create a /review slash command containing the checklist, invoked when starting reviews.

Nội dung được khóa nguồn chọn: Create a /review slash command containing the checklist, invoked when starting reviews.. Checklist chỉ cần khi review, còn nhóm làm nhiều việc khác. Lệnh /review tái sử dụng tám mục đúng lúc, tránh dán tay và tránh nạp hướng dẫn review vào mọi tác vụ. Skills hiện là cách đóng gói lệnh tái sử dụng trong Claude Code; custom slash command cũ vẫn được hỗ trợ.

#### Vì sao các phương án khác không phù hợp?

- **Create a dedicated review subagent with the checklist embedded in its configuration.**: Create a dedicated review subagent with the checklist embedded in its configuration. — Subagent review có thể hữu ích để cô lập ngữ cảnh nhưng thêm một kiến trúc agent là nhiều hơn nhu cầu tái sử dụng checklist theo lệnh.
- **Add the checklist to the project's CLAUDE.md file under a "Code Review" section.**: Add the checklist to the project's CLAUDE.md file under a "Code Review" section. — CLAUDE.md nạp thường trực nên checklist dài xuất hiện cả khi viết feature hoặc docs, làm tăng context không liên quan.
- **Configure plan mode as the default for code review sessions.**: Configure plan mode as the default for code review sessions. — Plan mode thay cách thực thi chứ không lưu và gọi lại nội dung checklist.

**Tham khảo:**

- [Extend Claude with skills](https://code.claude.com/docs/en/skills)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**slash command containing, Claude Code, dedicated review subagent, CLAUDE, Code Review[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q205 · single choice · — not answered

You have testing conventions that must be uniformly applied, but your test files are distributed alongside source code files (e.g., Button. test. tsx next to Button. tsx). Why is creating a rule file in . claude/rules/ better than modifying the root CLAUDE. md?

- **A.** The root CLAUDE .md is strictly reserved for environment variable expansion.
- **B.** The root CLAUDE .md cannot process testing frameworks like Jest or Vitest.
- **C.** Rules in . claude/rules/ can natively execute shell commands prior to loading, unlike the root configuration.
- ✅ **D.** Consolidating all conventions in the root CLAUDE .md requires Claude to infer which sections apply to which files, making the application of rules probabilistic rather than deterministic.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Consolidating all conventions in the root CLAUDE .md requires Claude to infer which sections apply to which files, making the application of rules probabilistic rather than deterministic.

Các file test nằm rải cạnh code nên rules có paths như **/*.test.tsx có thể nạp đúng quy ước theo đường dẫn. Ý chính là scope rõ hơn CLAUDE.md chung; việc model tuân thủ nội dung rule vẫn không phải cơ chế thực thi chắc chắn.

#### Vì sao các phương án khác không phù hợp?

- **The root CLAUDE .md cannot process testing frameworks like Jest or Vitest.**: CLAUDE.md có thể chứa quy ước Jest hoặc Vitest bình thường.
- **Rules in . claude/rules/ can natively execute shell commands prior to loading, unlike the root configuration.**: Rules là hướng dẫn được nạp, không mặc nhiên là shell hook.
- **The root CLAUDE .md is strictly reserved for environment variable expansion.**: CLAUDE.md chứa hướng dẫn dự án, không dành riêng cho biến môi trường.

**Cần xem lại:** Nguồn đối lập probabilistic/deterministic dễ gây nhầm: path matching có tính xác định, nhưng thực hiện hướng dẫn vẫn phụ thuộc model.

**Tham khảo:**

- [How Claude remembers your project](https://code.claude.com/docs/en/memory)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**CLAUDE[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q206 · single choice · — not answered

You need to add a date validation check ensuring event dates are in the future. This requires adding a conditional statement to one existing function in a single file. What is the most appropriate approach?

- **A.** Enter plan mode to analyze how the validation might impact other parts of the reservation flow
- **B.** Enter plan mode first to create a detailed implementation strategy before making the change
- **C.** Start with extended thinking mode enabled to ensure thorough reasoning about the validation logic
- ✅ **D.** Use direct execution to make the change

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use direct execution to make the change

Dùng thực thi trực tiếp cho điều kiện cục bộ trong một hàm đã có, đọc hành vi xung quanh và kiểm tra thay đổi. Giai đoạn lập kế hoạch riêng thêm ít giá trị với việc đã rõ phạm vi.

#### Vì sao các phương án khác không phù hợp?

- **Enter plan mode to analyze how the validation might impact other parts of the reservation flow**: Plan mode giúp việc liên phần chưa rõ nhưng đề chưa nêu tác động đó cho sửa một hàm.
- **Start with extended thinking mode enabled to ensure thorough reasoning about the validation logic**: Không bắt buộc extended thinking chỉ vì điều kiện validation nhỏ cần làm cẩn thận.
- **Enter plan mode first to create a detailed implementation strategy before making the change**: Chiến lược triển khai riêng chi tiết lặp lại mô tả việc đơn giản đã có.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Common workflows](https://code.claude.com/docs/en/common-workflows)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**direct execution, validation, detailed implementation strategy[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q207 · single choice · — not answered

You need to deterministically block any refund transaction that exceeds $500, escalating it to a human instead. What is the architecturally correct method to enforce this critical business rule using the Agent SDK?

- **A.** Add a strong, capitalized warning in the agent's system prompt forbidding refunds over $500.
- ✅ **B.** Implement a hook (e.g., PostToolUse or PreToolUse) to programmatically intercept and block the tool call execution.
- **C.** Set the agent's tool_choice parameter to auto so it can assess the financial risk dynamically.
- **D.** Provide 5 negative few-shot examples showing the agent successfully refusing high-value refunds.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Implement a hook (e.g., PostToolUse or PreToolUse) to programmatically intercept and block the tool call execution.

Quy tắc trên $500 cần kiểm tra bằng code trước khi refund thực thi, nên một hook trước hành động có thể chặn và chuyển người. Lựa chọn gom cả PostToolUse là không chính xác cho việc ngăn tác dụng phụ: hook chạy sau không hoàn tác giao dịch đã diễn ra.

#### Vì sao các phương án khác không phù hợp?

- **Add a strong, capitalized warning in the agent's system prompt forbidding refunds over $500.**: Cảnh báo in hoa vẫn dựa vào model tuân chỉ dẫn.
- **Provide 5 negative few-shot examples showing the agent successfully refusing high-value refunds.**: Ví dụ phủ định không tạo chốt kiểm tra amount xác định.
- **Set the agent's tool_choice parameter to auto so it can assess the financial risk dynamically.**: auto để model chọn tool không thực thi giới hạn nghiệp vụ.

**Cần xem lại:** Khóa chọn “PostToolUse or PreToolUse” quá rộng; chỉ kiểm tra trước thực thi hoặc trong backend mới ngăn giao dịch vượt hạn.

**Tham khảo:**

- [Hooks reference](https://code.claude.com/docs/en/hooks)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**PostToolUse, PreToolUse, refund, prompt forbidding refunds, Provide 5, financial risk dynamically[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q208 · single choice · — not answered

You're building a security scanning workflow. When engineers need to locate all occurrences of a dangerous function like eval() across a large codebase, which tool should your agent use for content search?

- **A.** Use Bash to run ls -R | grep eval to recursively list files containing eval.
- **B.** Use Glob with a pattern like */eval to find files, then Read each matching file.
- ✅ **C.** Use Grep to search for the pattern "eval(" across all files in the codebase.
- **D.** Read the project's main entry file and follow import statements to trace where eval might be used.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use Grep to search for the pattern "eval(" across all files in the codebase.

Dùng Grep tìm nội dung eval( trong mã nguồn. Glob khớp đường dẫn, còn yêu cầu tìm văn bản bên trong tệp. Kiểm toán bảo mật vẫn cần escape mẫu và rà theo ngôn ngữ.

#### Vì sao các phương án khác không phù hợp?

- **Use Glob with a pattern like **/*eval to find files, then Read each matching file.**: Glob tìm tên tệp khớp mẫu nên bỏ lời gọi eval trong tên tệp không liên quan.
- **Use Bash to run ls -R | grep eval to recursively list files containing eval.**: Đầu ra ls là đường dẫn nên pipe sang grep không tìm nội dung mã nguồn trong tệp.
- **Read the project's main entry file and follow import statements to trace where eval might be used.**: Lần import từ một điểm vào có thể bỏ module chưa dùng, test và điểm vào dịch vụ khác.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Use Grep, codebase, Use Glob, Use Bash, follow import statements[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q209 · single choice · — not answered

You're implementing a caching layer for API responses to speed up the /products endpoint. You have a rough idea —Redis with a 5-minute TTL—but you're new to production caching and aren't sure what other considerations a robust implementation requires. What's the most effective way to start your iterative workflow?

- ✅ **A.** Ask Claude to interview you about the caching requirements before implementing, surfacing considerations like invalidation strategies, cache layers, consistency guarantees, and failure modes.
- **B.** Write a specification with your known requirements and "TBD" markers for uncertain areas, having Claude propose solutions for each TBD as it implements.
- **C.** Use plan mode to analyze the current/products endpoint implementation, then provide your caching requirements once Claude explains how the existing code is structured.
- **D.** Start with a minimal request: "Add Redis caching to/products with 5-minute TTL." Add features and fix issues through follow-up prompts as problems surface during testing.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Ask Claude to interview you about the caching requirements before implementing, surfacing considerations like invalidation strategies, cache layers, consistency guarantees, and failure modes.

Yêu cầu phỏng vấn làm rõ trước triển khai để phát hiện invalidation, nhất quán, lớp cache và hành vi lỗi còn thiếu trong ý TTL năm phút. Tránh cam kết sớm vào cache chưa đủ đặc tả.

#### Vì sao các phương án khác không phù hợp?

- **Use plan mode to analyze the current/products endpoint implementation, then provide your caching requirements once Claude explains how the existing code is structured.**: Khảo sát mã hữu ích nhưng chờ developer cung cấp yêu cầu chưa biết không chủ động tìm ra chúng.
- **Start with a minimal request: "Add Redis caching to/products with 5-minute TTL." Add features and fix issues through follow-up prompts as problems surface during testing.**: Yêu cầu chỉ Redis và TTL đẩy quyết định thiết kế đến lúc lỗi xuất hiện.
- **Write a specification with your known requirements and "TBD" markers for uncertain areas, having Claude propose solutions for each TBD as it implements.**: Giải TBD khi đang triển khai có thể chốt hạ tầng trước khi người dùng đánh giá đánh đổi quan trọng.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Common workflows](https://code.claude.com/docs/en/common-workflows)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Ask Claude, TTL, products endpoint implementation, Add Redis, TBD[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q210 · single choice · — not answered

You're implementing a complex graph traversal algorithm with specific performance requirements and edge cases to handle (disconnected nodes, cycles, weighted edges). You want to structure your workflow for efficient iterative refinement with Claude. What approach will most effectively enable progressive improvement across multiple iterations?

- **A.** Provide Claude with a reference implementation from documentation, then ask it to rewrite the code to match your codebase style and add the required edge case handling, comparing outputs against the reference.
- ✅ **B.** Write a test suite covering expected behavior, edge cases, and performance requirements before implementation. Ask Claude to write code that passes the tests, then iterate by sharing test failures with each refinement request.
- **C.** Have Claude extensively research the algorithm and create a detailed implementation plan using extended thinking, then implement the complete solution based on that plan.
- **D.** Provide Claude with a detailed natural language specification of the algorithm, including all requirements and edge cases. Review each output manually and provide descriptive feedback on what behavior needs to change.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Write a test suite covering expected behavior, edge cases, and performance requirements before implementation. Ask Claude to write code that passes the tests, then iterate by sharing test failures with each refinement request.

Tạo test chạy được cho hành vi, ca biên, hiệu năng trước rồi cấp lỗi cụ thể trong từng vòng sửa. Test biến nút rời, chu trình, cạnh có trọng số thành bằng chứng chấp nhận lặp lại được.

#### Vì sao các phương án khác không phù hợp?

- **Provide Claude with a detailed natural language specification of the algorithm, including all requirements and edge cases. Review each output manually and provide descriptive feedback on what behavior needs to change.**: Phản hồi mô tả thủ công ít lặp lại được và có thể bỏ hồi quy ở ca từng kiểm.
- **Provide Claude with a reference implementation from documentation, then ask it to rewrite the code to match your codebase style and add the required edge case handling, comparing outputs against the reference.**: Triển khai tham khảo có thể có yêu cầu khác và không cấp chốt hiệu năng, ca biên của dự án.
- **Have Claude extensively research the algorithm and create a detailed implementation plan using extended thinking, then implement the complete solution based on that plan.**: Kế hoạch đã nghiên cứu hữu ích nhưng không thay phản hồi thực thi cho các lần triển khai tiếp.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**performance requirements, Ask Claude, Provide Claude, Have Claude[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q211 · single choice · — not answered

You're Implementing a feature where users refine their playlist preferences through multiple conversation turns. After deploying, you notice Claude's responses don't reflect what us earlier in the same conversation—for example, a user says they love jazz, but two messages later Claude asks what genres they enjoy. What is the most likely cause?

- **A.** The model's context window has been exceeded by the conversation length
- **B.** Claude requires a vector database connection to maintain conversation memory
- **C.** The Claude API requires a session_id parameter that you haven't configured
- ✅ **D.** Your application isn't including prior messages in the messages array

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Your application isn't including prior messages in the messages array

Messages API không tự giữ trạng thái: mỗi yêu cầu cần gửi các lượt user và assistant liên quan trước đó. Bỏ sở thích jazz khiến phản hồi sau hành xử như chưa từng thấy.

#### Vì sao các phương án khác không phù hợp?

- **The model's context window has been exceeded by the conversation length**: Quên chỉ sau hai tin nhắn không phải bằng chứng cửa sổ ngữ cảnh đã đầy.
- **The Claude API requires a session_id parameter that you haven't configured**: Thiếu session_id không phải cơ chế của Messages API để cấp lịch sử nhiều lượt thông thường.
- **Claude requires a vector database connection to maintain conversation memory**: Vector database là bộ nhớ ngoài tùy chọn, không bắt buộc để nhớ lượt gần đã cấp.

**Cần xem lại:** Đề bị cắt nhưng ví dụ sở thích vừa nói vẫn chỉ ra lỗi bỏ lịch sử messages.

**Tham khảo:**

- [Create a Message](https://platform.claude.com/docs/en/api/messages/create)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**including prior messages, conversation, The Claude API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q212 · single choice · — not answered

You're implementing a new payment processing module that must follow your project's established patterns for database transactions, error handling, and audit logging. You've identified three existing modules that exemplify these patterns: db_utils.py, error_handlers.py, and audit_logger.py. This is a one-off integration task—these patterns are well-documented in your team wiki and don't need additional project-level documentation. What's the most effective approach?

- **A.** Describe the patterns from the three modules in natural language in your prompt, explaining the transaction handling approach, error format, and logging conventions Claude should follow.
- **B.** Ask Claude to explore your codebase to find and understand the transaction, error handling, and logging patterns before generating the new module.
- **C.** Add documentation of each pattern to your CLAUDE.md file, establishing them as project conventions that Claude will apply automatically.
- ✅ **D.** Use @references to include the three modules directly in your prompt, giving Claude concrete code examples of the patterns to follow.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use @references to include the three modules directly in your prompt, giving Claude concrete code examples of the patterns to follow.

Tham chiếu trực tiếp ba module đã tìm để Claude xem mẫu transaction, lỗi, audit cụ thể cho tích hợp một lần. Ví dụ thật giảm mất ý khi diễn giải mà không thêm tài liệu bền không cần.

#### Vì sao các phương án khác không phù hợp?

- **Describe the patterns from the three modules in natural language in your prompt, explaining the transaction handling approach, error format, and logging conventions Claude should follow.**: Diễn giải quy ước mã có thể bỏ giao diện chính xác hoặc hành vi transaction, log tinh tế.
- **Ask Claude to explore your codebase to find and understand the transaction, error handling, and logging patterns before generating the new module.**: Khám phá rộng lặp việc định vị đã hoàn thành khi tìm ba module mẫu.
- **Add documentation of each pattern to your CLAUDE.md file, establishing them as project conventions that Claude will apply automatically.**: Thêm tài liệu CLAUDE.md bền vượt nhu cầu một lần và lặp hướng dẫn wiki đã có.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Common workflows](https://code.claude.com/docs/en/common-workflows)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Claude, Ask Claude, error handling[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q213 · single choice · — not answered

You're implementing the escalation logic for when the agent should call a human. Your team processes for different approaches for triggering escalation. Which approach will most reliably identify cases that genuinely require human intervention?

- **A.** Configure the agent to escalate after three consecutive tools fails to resolve the customer's stated issue, ensuring a reasonable attempt before involving a human.
- **B.** Build a rules engine that maps specific issue types, customer segments and product categories to escalation decisions, removing the need for model judgment calls.
- **C.** Implement sentiment analysis that monitors for frustration indicators (e.g., all-caps, repeated questions, exclamations) and trigger escalation when the frustration score exceeds a configured threshold.
- ✅ **D.** Instruct the agent to escalate when the customer requests a human. When the issue requires policy exceptions, or the agent can not make meaningful progress.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Instruct the agent to escalate when the customer requests a human. When the issue requires policy exceptions, or the agent can not make meaningful progress.

Nhu cầu người thật, ngoại lệ chính sách và không còn tiến triển là các lý do gắn trực tiếp với quyền hạn hoặc khả năng giải quyết. Chúng đáng tin hơn dùng cảm xúc hay một bộ đếm cố định làm đại diện cho độ khó.

#### Vì sao các phương án khác không phù hợp?

- **Configure the agent to escalate after three consecutive tools fails to resolve the customer's stated issue, ensuring a reasonable attempt before involving a human.**: Ba lỗi có thể chỉ là timeout tạm thời, còn yêu cầu người thật cần được đáp ứng sớm hơn.
- **Build a rules engine that maps specific issue types, customer segments and product categories to escalation decisions, removing the need for model judgment calls.**: Phân loại cứng không bao quát ngoại lệ hoặc tình trạng không tiến triển trong cuộc hội thoại.
- **Implement sentiment analysis that monitors for frustration indicators (e.g., all-caps, repeated questions, exclamations) and trigger escalation when the frustration score exceeds a configured threshold.**: Bực bội không tự chứng minh tác vụ vượt quyền hoặc vượt khả năng.

**Cần xem lại:** Một số từ trong đề bị méo; phần lựa chọn vẫn thể hiện chủ đề escalation.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**requires policy exceptions, reasonable attempt before, escalation[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q214 · single choice · — not answered

You've asked Claude Code to build a PDF report generation feature. The initial implementation queries the database correctly, but the output has formatting issues: table columns are too narrow causing content truncation, dates display without proper formatting, and page break handling is incorrect. You've noticed these issues interact — changing column widths affects how dates render, and page breaks depend on content height. What's the most effective approach for iterating toward a working solution?

- **A.** Provide all three issues in a single detailed message with exact specifications for each, allowing Claude to address them together in one update.
- **B.** Start fresh with a detailed prompt specifying all formatting requirements upfront.
- ✅ **C.** Address the column width issue first with specific measurements, verify it works, then fix date formatting within the corrected columns, then adjust page breaks— testing after each change.
- **D.** Show Claude an example of a correctly formatted report and ask it to match that output, rather than listing the specific technical issues.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Address the column width issue first with specific measurements, verify it works, then fix date formatting within the corrected columns, then adjust page breaks— testing after each change.

Sửa và kiểm độ rộng cột trước, rồi hiển thị ngày, rồi ngắt trang vì hình học bước trước ảnh hưởng bước sau. Vòng chỉnh nhỏ có đo giúp định vị lỗi mới.

#### Vì sao các phương án khác không phù hợp?

- **Provide all three issues in a single detailed message with exact specifications for each, allowing Claude to address them together in one update.**: Đổi mọi lỗi tương tác cùng lúc khiến khó biết chỉnh nào gây lỗi bố cục mới.
- **Show Claude an example of a correctly formatted report and ask it to match that output, rather than listing the specific technical issues.**: Báo cáo mẫu giúp xác định đích nhưng không tách phụ thuộc triển khai gây cắt chữ.
- **Start fresh with a detailed prompt specifying all formatting requirements upfront.**: Làm lại bỏ phần truy vấn database đang đúng mà chưa có bằng chứng cần viết lại.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**page breaks, single detailed message, Show Claude, formatting requirements upfront[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q215 · single choice · — not answered

You've asked Claude to write a data migration script, but the initial output doesn't correctly handle records with null values in required fields. What's the most effective way to iterate toward a working solution?

- **A.** Add "think harder about edge cases" to your prompt and request a complete rewrite of the migration logic.
- ✅ **B.** Provide a test case with example input containing null values and the expected output, then ask Claude to fix it.
- **C.** Describe the null value problem in detail and ask Claude to regenerate the entire script with improved edge case handling.
- **D.** Manually edit the generated code to fix the null handling, then continue working with Claude on other parts.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Provide a test case with example input containing null values and the expected output, then ask Claude to fix it.

Cấp ví dụ thất bại có null cùng kết quả migration mong đợi. Cách này nêu chính xác hành vi thiếu và tạo kiểm tra hồi quy cho bản sửa.

#### Vì sao các phương án khác không phù hợp?

- **Manually edit the generated code to fix the null handling, then continue working with Claude on other parts.**: Sửa tay có thể hết lỗi nhưng chưa dùng quy trình cộng tác lặp và chưa truyền quy tắc cho lần sau.
- **Describe the null value problem in detail and ask Claude to regenerate the entire script with improved edge case handling.**: Sinh lại toàn bộ từ mô tả đổi nhiều mã hơn cần và thiếu ví dụ null chạy kiểm được.
- **Add "think harder about edge cases" to your prompt and request a complete rewrite of the migration logic.**: “Nghĩ kỹ hơn” không nêu hành vi null cần có và không tạo điều kiện chấp nhận đo được.

**Tham khảo:**

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**null values, continue working, null value problem, think harder about[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q216 · single choice · — not answered

You've configured the system so that all four subagents have access to the complete set of 18 tools. During testing, agents frequently call tools outside their specialization—the synthesis agent attempts web searches, and the report generator tries to analyze documents. What is the primary cause of this poor tool selection behavior?

- ✅ **A.** Choosing from 18 tools instead of 4-5 relevant ones increases decision complexity beyond reliable selection thresholds.
- **B.** The agents' role descriptions in their system prompts conflict with having access to tools outside that role.
- **C.** The tool definitions consume too much context window space, leaving insufficient room for task content.
- **D.** The coordinator cannot track which capabilities each subagent has, leading to misrouted tasks.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Choosing from 18 tools instead of 4-5 relevant ones increases decision complexity beyond reliable selection thresholds.

Cấp công cụ không liên quan làm lớn không gian quyết định và cho phép gọi ngoài vai trò. Chỉ cấp tool cần thiết cho từng worker thay vì dựa mỗi prompt vai trò. Mười tám không phải ngưỡng lỗi phổ quát.

#### Vì sao các phương án khác không phù hợp?

- **The agents' role descriptions in their system prompts conflict with having access to tools outside that role.**: Bất nhất vai trò/bộ tool là vấn đề góp phần nhưng chưa chứng minh mô tả vai trò có mâu thuẫn chữ nghĩa.
- **The tool definitions consume too much context window space, leaving insufficient room for task content.**: Đề không báo cạn ngữ cảnh; triệu chứng cụ thể là chọn tool không liên quan.
- **The coordinator cannot track which capabilities each subagent has, leading to misrouted tasks.**: Không có bằng chứng coordinator theo dõi năng lực sai; chính worker đang gọi sai.

**Cần xem lại:** Không có ngưỡng phổ quát trong tài liệu rằng 18 tool kém tin cậy còn 4–5 thì tin cậy. Cần biên tập lại khẳng định tuyệt đối của lựa chọn được khóa.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)
- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**increases decision complexity, tools outside, leaving insufficient room, coordinator cannot track[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q217 · single choice · — not answered

You've configured your Claude agent with three MCP servers: 

- one for git operations, 
- one for Jira ticket management, 
- and one for documentation search. 

When a user asks the agent to "create a branch for JIRA- 123 and add documentation links to the ticket," 

how does the agent access tools across these servers?

- **A.** The agent automatically selects the most relevant server based on the request and loads only that server's tools.
- **B.** You must specify which MCP server to use for each turn, and the agent can only access one server's tools at a time.
- **C.** The agent queries each server sequentially to determine which handles each tool, routing calls based on tool name prefixes.
- ✅ **D.** Tools from all configured MCP servers are discovered at connection time and available simultaneously to the agent.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Tools from all configured MCP servers are discovered at connection time and available simultaneously to the agent.

Các MCP server được cấu hình có thể cùng cung cấp tool để agent ghép git, Jira và docs trong một tác vụ; không cần chọn một server cho cả lượt.

#### Vì sao các phương án khác không phù hợp?

- **The agent queries each server sequentially to determine which handles each tool, routing calls based on tool name prefixes.**: Không cần hỏi lại từng server tuần tự để biết tool sau discovery.
- **You must specify which MCP server to use for each turn, and the agent can only access one server's tools at a time.**: MCP không giới hạn một server mỗi lượt.
- **The agent automatically selects the most relevant server based on the request and loads only that server's tools.**: Chỉ nạp một server tự động không phải quy tắc chung; có thể defer theo tool.

**Tham khảo:**

- [Claude Code — MCP](https://code.claude.com/docs/en/mcp)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**MCP, server sequentially, agent automatically selects[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q218 · single choice · — not answered

You've configured your Claude agent with three MCP servers: one for git operations, one for Jira ticket management, and one for documentation search. When a user asks the agent to "create a branch for JIRA-123 and add documentation links to the ticket," how does the agent access tools across these servers?

- **A.** The agent queries each server sequentially to determine which handles each tool, routing calls based on tool name prefixes.
- **B.** You must specify which MCP server to use for each turn, and the agent can only access one server's tools at a time.
- ✅ **C.** Tools from all configured MCP servers are discovered at connection time and available simultaneously to the agent.
- **D.** The agent automatically selects the most relevant server based on the request and loads only that server's tools.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Tools from all configured MCP servers are discovered at connection time and available simultaneously to the agent.

Các server đã cấu hình cung cấp nhiều tập công cụ cho cùng agent; agent không bị giới hạn một server mỗi lượt. Với cấu hình nạp thông thường, tool từ các kết nối đã thành công có thể dùng chung, nên có thể nối thao tác git, Jira và tìm tài liệu.

#### Vì sao các phương án khác không phù hợp?

- **The agent queries each server sequentially to determine which handles each tool, routing calls based on tool name prefixes.**: Không cần hỏi tuần tự từng server để biết mọi tool nếu đã có registry khám phá.
- **You must specify which MCP server to use for each turn, and the agent can only access one server's tools at a time.**: Giới hạn một server mỗi lượt không phải đặc tính bắt buộc của MCP.
- **The agent automatically selects the most relevant server based on the request and loads only that server's tools.**: Chỉ nạp một server bỏ mất công cụ cần cho yêu cầu đa hệ thống.

**Cần xem lại:** Khẳng định “all…at connection time” phụ thuộc eager loading; tool search/deferred discovery có thể trì hoãn tải công cụ.

**Tham khảo:**

- [Connect to external tools with MCP](https://code.claude.com/docs/en/agent-sdk/mcp)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**MCP, server sequentially, agent automatically selects[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q219 · single choice · — not answered

You've documented API error handling conventions in a CLAUDE.md file at your project root, specifying that endpoint handlers should use a custom ApiError class. After several sessions, you notice Claude Code sometimes follows these conventions and sometimes uses generic try/catch blocks with string messages. The inconsistency appears random across different coding sessions. What's the most efficient first diagnostic step?

- ✅ **A.** Run /memory to check which memory files are loaded and verify your CLAUDE.md is included.
- **B.** Create path-specific rules in claude/rules/handlers.md with YAML frontmatter scoping the error handling instructions to your API handler files.
- **C.** Add more detailed code examples to your CLAUDE.md showing the exact ApiError usage pattern for different endpoint types.
- **D.** Search for conflicting instructions in ~/.claude/CLAUDE.md or ~/.claude/rules/ that might override your project conventions.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Run /memory to check which memory files are loaded and verify your CLAUDE.md is included.

Kiểm tra việc nạp hướng dẫn trước khi viết thêm luật. Khóa dùng /memory để xem vị trí bộ nhớ; tài liệu hiện tại chỉ /context mới kiểm các CLAUDE.md và rules thực sự đã nạp.

#### Vì sao các phương án khác không phù hợp?

- **Add more detailed code examples to your CLAUDE.md showing the exact ApiError usage pattern for different endpoint types.**: Thêm ví dụ không giúp nếu CLAUDE.md liên quan chưa hề nạp vào phiên.
- **Search for conflicting instructions in ~/.claude/CLAUDE.md or ~/.claude/rules/ that might override your project conventions.**: Tìm luật user xung đột là bước tiếp hợp lý sau khi biết hướng dẫn nào thực sự đã nạp.
- **Create path-specific rules in claude/rules/handlers.md with YAML frontmatter scoping the error handling instructions to your API handler files.**: Thêm rule theo phạm vi đổi cấu hình trước khi chẩn đoán tệp dự án hiện tại có được nạp không.

**Cần xem lại:** /memory hiện tại liệt kê vị trí kể cả tệp chưa có; /context xác minh CLAUDE.md/rules đã nạp. Giữ khóa nguồn nhưng cần cập nhật nghĩa lệnh trước xuất bản.

**Tham khảo:**

- [How Claude remembers your project](https://code.claude.com/docs/en/memory)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**CLAUDE, ApiError, YAML, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q220 · single choice · — not answered

Your agent achieves a low first-contact resolution rate because it attempts to autonomously handle complex policy exceptions, while simultaneously escalating straightforward tasks. What is the most effective approach to improve this escalation calibration?

- **A.** Require the agent to self-report a confidence score (1-10) and route to humans when confidence falls below 7.
- **B.** Deploy a separate classifier model to predict which requests need escalation before the main agent begins.
- **C.** Implement sentiment analysis to detect frustration levels and automatically escalate when they are high.
- ✅ **D.** Add explicit escalation criteria to the system prompt with few-shot examples demonstrating when to escalate versus resolve autonomously.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add explicit escalation criteria to the system prompt with few-shot examples demonstrating when to escalate versus resolve autonomously.

Agent đang chọn sai giữa tự xử lý và ngoại lệ, nên cần ranh giới escalation rõ trong prompt kèm ví dụ đối chiếu. Các ví dụ định nghĩa khi nào quyền hạn đủ để giải quyết và khi nào phải chuyển; quy tắc bắt buộc vẫn nên được thực thi bằng code.

#### Vì sao các phương án khác không phù hợp?

- **Deploy a separate classifier model to predict which requests need escalation before the main agent begins.**: Classifier riêng thêm thành phần trước khi sửa tiêu chí đang thiếu trong agent chính.
- **Require the agent to self-report a confidence score (1-10) and route to humans when confidence falls below 7.**: Confidence tự báo chưa hiệu chuẩn không đáng tin làm ngưỡng chuyển người.
- **Implement sentiment analysis to detect frustration levels and automatically escalate when they are high.**: Bực bội có thể đi cùng tác vụ đơn giản nên không thay thế đánh giá quyền hạn.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**autonomously, separate classifier model, confidence falls below, Implement sentiment analysis[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q221 · single choice · — not answered

Your agent has a log_workout tool that accepts exercise_type (string), value (number), and measurement (string). Production monitoring shows the agent frequently passes mismatched combinations-using measurement: "reps" for cardio exercises like running, or measurement: "miles" for strength exercises like bench press. Your exercises naturally divide into two categories: cardio (measured in time or distance) and strength (measured in reps and sets). 23% of tool calls have invalid combinations. What approach would most effectively reduce these errors?

- **A.** Add enum constraints on measurement limiting values to "minutes", "miles", "reps", or "sets" to prevent arbitrary measurement strings.
- **B.** Add explicit examples to the tool description showing valid combinations (e.g., "For running: use minutes or miles. For push-ups: use reps") with constraints for each exercise category.
- **C.** Implement server-side validation returning descriptive errors for invalid combinations, allowing the agent to retry with corrections.
- ✅ **D.** Split into log_cardio_workout (with duration_minutes or distance_miles parameters) and log_strength_workout (with reps and sets parameters).

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Split into log_cardio_workout (with duration_minutes or distance_miles parameters) and log_strength_workout (with reps and sets parameters).

Tách ghi cardio và sức mạnh để thời gian/quãng đường và số lần/hiệp thuộc các schema khác nhau. Giao diện thông thường không còn ghép sai nhóm bài với đơn vị thay vì chỉ sửa sau lỗi.

#### Vì sao các phương án khác không phù hợp?

- **Implement server-side validation returning descriptive errors for invalid combinations, allowing the agent to retry with corrections.**: Validation máy chủ bắt lỗi sau lần gọi sai nên luồng lỗi 23% vẫn tồn tại.
- **Add enum constraints on measurement limiting values to "minutes", "miles", "reps", or "sets" to prevent arbitrary measurement strings.**: Enum đơn vị chặn giá trị lạ nhưng vẫn cho ghép đơn vị hợp lệ với sai nhóm bài.
- **Add explicit examples to the tool description showing valid combinations (e.g., "For running: use minutes or miles. For push-ups: use reps") with constraints for each exercise category.**: Ví dụ làm rõ quy tắc theo xác suất; tham số riêng theo loại biểu đạt cấu trúc hợp lệ rõ hơn.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Split into log_cardio_workout, invalid combinations, prevent arbitrary measurement, use reps") with constraints for each exercise category.[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q222 · single choice · — not answered

Your agent has access to 50+ specialized API connectors for different external services. As the connector library grew, tool selection accuracy dropped to 58%. You design a search_connectors(description) tool that finds matching connectors, but in testing agents frequently skip searching and call connectors directly (often incorrectly), or search select wrong connectors from the filtered results. How should you design the tool composition pattern to address both issues?

- **A.** Enhance all connector descriptions with detailed usage samples, edge cases, and input requirements. Add few-shot examples showing the correct search-then-use workflow.
- ✅ **B.** Design search_connectors to dynamically add matched connectors to the agent's available tools. Connectors start unavailable and persist once discovered.
- **C.** Design connectors with built-in compatibility validation that return descriptive errors for mismatched requests.
- **D.** Design a find_and_execute(description, params) composite tool that searches and immediately executes the best matching connector.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Design search_connectors to dynamically add matched connectors to the agent's available tools. Connectors start unavailable and persist once discovered.

Ẩn connector cho đến khi tìm kiếm phát hiện các định nghĩa liên quan rồi chỉ cấp những kết quả phù hợp. Cấu trúc này buộc khám phá trước khi dùng và thu hẹp lựa chọn của model.

#### Vì sao các phương án khác không phù hợp?

- **Design connectors with built-in compatibility validation that return descriptive errors for mismatched requests.**: Lỗi tương thích chỉ phát hiện chọn sai sau khi gọi và vẫn để mọi connector cạnh tranh trong ngữ cảnh.
- **Design a find_and_execute(description, params) composite tool that searches and immediately executes the best matching connector.**: Tìm-rồi-chạy cam kết connector ngay, bỏ cơ hội để model xem các kết quả và tham số.
- **Enhance all connector descriptions with detailed usage samples, edge cases, and input requirements. Add few-shot examples showing the correct search-then-use workflow.**: Mô tả và ví dụ có ích nhưng không ngăn bỏ qua tìm kiếm nếu mọi connector vẫn được cấp.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**search_connectors, dynamically add matched connectors, built-in compatibility validation, best matching connector, all connector descriptions[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q223 · single choice · — not answered

Your agent has analyzed a complex service module—reading 23 source files, tracing request flows, and identifying error handling patterns. A developer needs to develop two testing strategies before committing to one: end-to-end tests with mocked external services vs. snapshot tests capturing expected outputs. The developer needs to independently develop both approaches to evaluate trade-offs. How should you manage the sessions?

- **A.** Start two fresh sessions, having each re-read the relevant source files before beginning.
- **B.** Export the analysis session's key findings to a file, then create two new sessions that reference this file.
- **C.** Continue in the original session, developing end-to-end tests first, then snapshot tests sequentially.
- ✅ **D.** Resume the analysis session with fork_session enabled, creating a separate branch for each testing strategy.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Resume the analysis session with fork_session enabled, creating a separate branch for each testing strategy.

Hai chiến lược cần cùng kiến thức đã khám phá nhưng phát triển độc lập. Fork từ session phân tích sao chép ngữ cảnh ban đầu cho mỗi nhánh và tránh quyết định của chiến lược này làm lệch chiến lược kia.

#### Vì sao các phương án khác không phù hợp?

- **Export the analysis session's key findings to a file, then create two new sessions that reference this file.**: Tóm tắt sang file dùng được nhưng có thể mất chi tiết của 23 file đã phân tích.
- **Continue in the original session, developing end-to-end tests first, then snapshot tests sequentially.**: Phát triển tuần tự trong một session dễ trộn giả định giữa hai chiến lược.
- **Start two fresh sessions, having each re-read the relevant source files before beginning.**: Đọc lại từ đầu lặp công đã làm thay vì tái dùng ngữ cảnh.

**Tham khảo:**

- [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**analysis session, each testing strategy, end-to-end tests, files before beginning[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q224 · single choice · — not answered

Your agent has called lookup_order multiple times while investigating a customer's return requests. Each response includes 40+ fields (items, shipping details, payment info, status history). Tool outputs now represent the majority of the conversation's context. The customer mentions two more orders they want to discuss. What's the effective approach before making additional lookups?97

- **A.** Have the model generate a natural language summary of each order's key details, replacing structured responses with prose descriptions
- **B.** Move all tool responses to a vector database with semantic indexing, retrieving relevant portions as the conversation continues
- ✅ **C.** Extract only return-relevant fields (items, purchase date, return window, status) from each existing order response, removing verbose details
- **D.** Proceed with additional lookups without modifying the existing tool output context

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Extract only return-relevant fields (items, purchase date, return window, status) from each existing order response, removing verbose details

Tool outputs chiếm đa số ngữ cảnh, trong khi việc trả hàng chỉ cần mã hàng, ngày mua, cửa sổ trả và trạng thái. Giữ các trường liên quan dưới dạng có cấu trúc giảm token mà vẫn bảo toàn giá trị chính xác trước các lượt lookup mới.

#### Vì sao các phương án khác không phù hợp?

- **Proceed with additional lookups without modifying the existing tool output context**: Giữ toàn bộ 40+ trường làm vấn đề phình ngữ cảnh tăng tiếp.
- **Move all tool responses to a vector database with semantic indexing, retrieving relevant portions as the conversation continues**: Vector database thêm hạ tầng và có nguy cơ truy hồi thiếu khi chỉ cần lọc trường.
- **Have the model generate a natural language summary of each order's key details, replacing structured responses with prose descriptions**: Văn xuôi có thể làm mất ngày hoặc giá trị chính xác vốn đã có cấu trúc.

**Cần xem lại:** Nguồn có hậu tố “97” lạc chỗ; giữ nguyên đề, không coi đó là dữ kiện.

**Tham khảo:**

- [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Extract only return-relevant fields, additional lookups, retrieving relevant portions, replacing structured responses[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q225 · single choice · — not answered

Your agent has spent 25 minutes exploring a game engine's rendering subsystem–reading shader code, buffer management, and frame synchronization logic. An engineer now asks it to understand how the physics engine integrates with rendering for collision debug overlays. You notice recent responses reference "typical rendering patterns" rather than the specific VulkanPipeline and FrameGraph classes it discovered earlier. 

What's the most effective approach?

- **A.** Spawn a sub-agent to explore physics independently, then manually synthesize its findings with the rendering knowledge accumulated in the main conversation.
- **B.** Continue in the current context with more targeted prompts referencing the specific classes by name.
- ✅ **C.** Summarize key rendering findings, then spawn a sub-agent for physics exploration with that summary in its initial context.
- **D.** Use /clear to reset context completely, then start fresh with physics exploration using file paths from the project's CLAUDE.md.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Summarize key rendering findings, then spawn a sub-agent for physics exploration with that summary in its initial context.

Tóm tắt kết quả rendering rồi giao cho subagent physics cung cấp điểm nối VulkanPipeline và FrameGraph mà không kéo toàn bộ lịch sử đã suy giảm.

#### Vì sao các phương án khác không phù hợp?

- **Continue in the current context with more targeted prompts referencing the specific classes by name.**: Nhắc tên lớp không giải quyết lượng ngữ cảnh đã gây suy giảm.
- **Spawn a sub-agent to explore physics independently, then manually synthesize its findings with the rendering knowledge accumulated in the main conversation.**: Khảo sát physics độc lập thiếu các điểm nối rendering đã biết.
- **Use /clear to reset context completely, then start fresh with physics exploration using file paths from the project's CLAUDE.md.**: Xóa hoàn toàn mất kiến thức shader và đồng bộ đã thu được.

**Tham khảo:**

- [Claude Code — Subagents](https://code.claude.com/docs/en/sub-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Summarize key rendering, VulkanPipeline, FrameGraph, targeted prompts referencing, rendering knowledge accumulated, CLAUDE[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q226 · single choice · — not answered

Your agent includes an update_game_score tool that accepts game_date (string), home_team (string), and away_team (string) parameters. Production logs reveal recurring issues: the agent uses team nicknames instead of official names, applies inconsistent date formats, and selects the wrong game when teams have rematches in the same season. What tool interface change would effectively prevent these errors?

- **A.** Add enum constraints listing valid team names for both team parameters, and add a regex pattern enforcing ISO 8601 format for the date parameter.
- ✅ **B.** Replace the three parameters with a single game_id parameter and a separate search_games lookup tool that returns matching game IDs.
- **C.** Add a season parameter to disambiguate rematches, and add a confirm_before_update flag that returns the resolved game details for the agent to verify before the score is committed.
- **D.** Add detailed examples to the tool description showing the required date format and complete list of official team names.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Replace the three parameters with a single game_id parameter and a separate search_games lookup tool that returns matching game IDs.

Tra trận bằng search_games rồi truyền game_id duy nhất cho công cụ cập nhật. Một mã ổn định tránh ghép lại danh tính từ tên, ngày không nhất quán và giả định trận tái đấu.

#### Vì sao các phương án khác không phù hợp?

- **Add a season parameter to disambiguate rematches, and add a confirm_before_update flag that returns the resolved game details for the agent to verify before the score is committed.**: Mùa giải và cờ xác nhận vẫn phụ thuộc ghép đúng tên, ngày trước khi xác định trận cụ thể.
- **Add detailed examples to the tool description showing the required date format and complete list of official team names.**: Ví dụ trong mô tả giảm lỗi tên nhưng không loại danh tính ghép còn mơ hồ.
- **Add enum constraints listing valid team names for both team parameters, and add a regex pattern enforcing ISO 8601 format for the date parameter.**: Enum và regex ngày kiểm chính tả, định dạng mà không chứng minh chọn đúng trận tái đấu.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**parameters, IDs, confirm_before_update flag, tool description showing, ISO 8601[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q227 · single choice · — not answered

Your agent is handling a billing dispute. After calling get_customer and lookup_order, it identifies that the dispute involves a promotional pricing error requiring manager approval–beyond the agent's authorization level. 

How should the workflow handle this mid-process escalation?

- **A.** Persist the complete conversation and tool response history to a database, then call escalate_to_human with a reference ID.
- **B.** Call escalate_to_human passing only the customer's original message.
- **C.** Attempt the refund with process_refund anyway, escalating only if the system rejects the transaction.
- ✅ **D.** Compile a structured handoff with customer details, order info, and the identified issue before calling escalate_to_human.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Compile a structured handoff with customer details, order info, and the identified issue before calling escalate_to_human.

Tóm tắt customer, order và pricing error trước escalate giữ kết quả điều tra cho quản lý, đồng thời tôn trọng giới hạn quyền refund.

#### Vì sao các phương án khác không phù hợp?

- **Call escalate_to_human passing only the customer's original message.**: Chỉ tin nhắn gốc bỏ chẩn đoán đã xác minh.
- **Attempt the refund with process_refund anyway, escalating only if the system rejects the transaction.**: Thử refund vượt quyền không phải cách kiểm tra chính sách.
- **Persist the complete conversation and tool response history to a database, then call escalate_to_human with a reference ID.**: ID trỏ lịch sử chưa bảo đảm người tiếp nhận đọc được nội dung.

**Tham khảo:**

- [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**before calling escalate_to_human, pricing error, Call escalate_to_human passing, process_refund anyway, ID[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q228 · single choice · — not answered

Your agent is handling a billing dispute. After calling get_customer and lookup_order, it identifies that the dispute involves a promotional pricing error requiring manager approval—beyond the agent's authorization level. How should the workflow handle this mid-process escalation?

- **A.** Call escalate_to_human passing only the customer's original message.
- **B.** Persist the complete conversation and tool response history to a database, then call escalate_to_human with a reference ID.
- ✅ **C.** Compile a structured handoff with customer details, order info, and the identified issue before calling escalate_to_human.
- **D.** Attempt the refund with process_refund anyway, escalating only if the system rejects the transaction.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Compile a structured handoff with customer details, order info, and the identified issue before calling escalate_to_human.

Tạo bàn giao cấu trúc gồm khách hàng, đơn hàng và lỗi giá khuyến mãi đã xác định trước chuyển người. Quản lý có đủ ngữ cảnh để tiếp tục không phải điều tra lại, agent vẫn giữ giới hạn thẩm quyền.

#### Vì sao các phương án khác không phù hợp?

- **Persist the complete conversation and tool response history to a database, then call escalate_to_human with a reference ID.**: Tham chiếu database chỉ dùng được khi người nhận truy cập và hiểu được; lựa chọn chưa bảo đảm bàn giao gọn, hành động được.
- **Call escalate_to_human passing only the customer's original message.**: Chỉ tin nhắn đầu bỏ xác minh khách, chi tiết đơn và ngoại lệ chính sách đã phát hiện.
- **Attempt the refund with process_refund anyway, escalating only if the system rejects the transaction.**: Thử hoàn trái quyền dựa vào backend chặn thay vì tuân thủ yêu cầu duyệt đã biết.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**calling, ID, Call escalate_to_human passing, process_refund anyway[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q229 · single choice · — not answered

Your agent uses three tools: get_property_details(property_id) returns data including street address, get_price_history(property_id) returns historical pricing, and get_neighborhood_info(address) returns area statistics. You observe that get_neighborhood_info always requires get_property_details first just to extract the address, even when users specify the property by ID. This creates unnecessary latency and failure coupling - if the first call fails, the neighborhood request also fails. What tool design change best addresses this?

- ✅ **A.** Change get_neighborhood_info to accept property_id, resolving the address internally.
- **B.** Add retry logic and timeout handling to get_property_details.
- **C.** Consolidate into a single get_property_with_neighborhood(property_id) tool returning both datasets.
- **D.** Create a lookup_address(property_id) helper tool for retrieving addresses.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Change get_neighborhood_info to accept property_id, resolving the address internally.

Bước lấy địa chỉ chỉ là phụ thuộc kỹ thuật ẩn của neighborhood lookup. Cho tool nhận property_id và tự resolve address chuyển việc tra cứu máy móc vào backend, tránh buộc model gọi get_property_details trước và giảm coupling giữa hai lời gọi.

#### Vì sao các phương án khác không phù hợp?

- **Create a lookup_address(property_id) helper tool for retrieving addresses.**: Helper mới vẫn tạo hai lời gọi nối tiếp và thêm điểm lỗi.
- **Add retry logic and timeout handling to get_property_details.**: Retry giúp khả năng phục hồi nhưng giữ nguyên phụ thuộc không cần thiết.
- **Consolidate into a single get_property_with_neighborhood(property_id) tool returning both datasets.**: Tool trả cả property và neighborhood làm lấy thêm dữ liệu khi chỉ cần neighborhood.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**get_neighborhood_info, get_property_details, retrieving addresses, single get_property_with_neighborhood[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q230 · single choice · — not answered

Your automated review calls the Claude API for each PR, using tool_use with a report_findings tool that returns a JSON array of finding objects (each with file_path, line_number, severity, category, and description). During testing on a large PR touching 30+ files, the response hits the max_tokens limit and the output is truncated mid-JSON, causing your pipeline's parser to fail. What is the most effective way to handle this?

- **A.** Add retry logic that detects truncated JSON and re-sends the request with instructions to report only critical and high severity findings.
- ✅ **B.** Split the review into multiple API calls that each analyze a subset of the changed files, then merge the resulting findings arrays.
- **C.** Increase max_tokens to the model's maximum and instruct Claude to keep finding descriptions under 50 words each.
- **D.** Switch from tool_use to prompting Claude to return findings as a markdown list.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Split the review into multiple API calls that each analyze a subset of the changed files, then merge the resulting findings arrays.

max_tokens làm dừng đầu ra giữa JSON; sửa parser không phục hồi phần chưa được sinh. Chia file thành các nhóm nhỏ cho mỗi request đủ ngân sách hoàn thành một mảng findings, sau đó hợp nhất và khử trùng.

#### Vì sao các phương án khác không phù hợp?

- **Increase max_tokens to the model's maximum and instruct Claude to keep finding descriptions under 50 words each.**: Tăng token có thể giúp tạm thời nhưng vẫn có giới hạn và không xử lý quy mô tăng.
- **Switch from tool_use to prompting Claude to return findings as a markdown list.**: Markdown bỏ cấu trúc máy đọc mà vẫn chịu giới hạn đầu ra.
- **Add retry logic that detects truncated JSON and re-sends the request with instructions to report only critical and high severity findings.**: Chỉ giữ lỗi nặng giảm độ bao phủ và không chắc tránh cắt lần nữa.

**Tham khảo:**

- [Handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, JSON, finding descriptions under, prompting Claude[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q231 · single choice · — not answered

Your automated reviewer uses a single prompt covering security issues, API design, and business logic correctness. Your evaluation suite shows strong recall findings (82%) but poor recall for business logic edge cases in quiz scoring (34%). When you add few-shot examples of logic bugs to the prompt, logic recall is 41% but API design recall drops to 68%. How should you address this trade-off to improve detection across both categories?

- **A.** Provide the full repository as context instead of just the changed files and surrounding code, giving the model deeper visibility into business logic.
- **B.** Upgrade to a more capable model tier, since its stronger reasoning will handle both concern types in a single prompt and eliminate the recall trade-off.
- **C.** Replace the few-shot examples with a detailed checklist of specific logic edge cases to verify, such as division-by-zero in score calculation or grading thresholds.
- ✅ **D.** Split the review into separate focused prompts - one for security and API design, another for business logic - each with dedicated examples, then combine findings before posting.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Split the review into separate focused prompts - one for security and API design, another for business logic - each with dedicated examples, then combine findings before posting.

Khi tăng ví dụ logic làm giảm recall API, các mục tiêu đang cạnh tranh sự chú ý trong cùng prompt. Các lượt kiểm tra chuyên biệt giữ ví dụ và tiêu chí tập trung cho từng nhóm rồi hợp nhất, tránh phải hy sinh một loại lỗi cho loại khác.

#### Vì sao các phương án khác không phù hợp?

- **Upgrade to a more capable model tier, since its stronger reasoning will handle both concern types in a single prompt and eliminate the recall trade-off.**: Model mạnh hơn có thể giúp nhưng không bảo đảm xóa sự cạnh tranh mục tiêu.
- **Provide the full repository as context instead of just the changed files and surrounding code, giving the model deeper visibility into business logic.**: Toàn bộ repository thêm nhiễu và không tổ chức lại các tiêu chí kiểm tra.
- **Replace the few-shot examples with a detailed checklist of specific logic edge cases to verify, such as division-by-zero in score calculation or grading thresholds.**: Checklist logic vẫn nằm trong cùng prompt và không tách các trọng tâm.

**Cần xem lại:** Đề bị thiếu từ sau “strong recall”; ý đối chiếu API và logic được suy ra từ phần sau.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, its stronger reasoning, visibility into business, specific logic edge[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q232 · single choice · — not answered

Your automated reviewer uses a single prompt covering security issues, API design, and business logic correctness. 

Your evaluation suite shows strong recall findings (82%) but poor recall for business logic edge cases in quiz scoring (34%). 

When you add few-shot examples of logic bugs to the prompt, logic recall is 41% but API design recall drops to 68%. 

How should you address this trade-off to improve detection across both categories?

- ✅ **A.** Split the review into separate focused prompts - one for security and API design, another for business logic - each with dedicated examples, then combine findings before posting.
- **B.** Upgrade to a more capable model tier, since its stronger reasoning will handle both concern types in a single prompt and eliminate the recall trade-off.
- **C.** Provide the full repository as context instead of just the changed files and surrounding code, giving the model deeper visibility into business logic.
- **D.** Replace the few-shot examples with a detailed checklist of specific logic edge cases to verify, such as division-by-zero in score calculation or grading thresholds.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Split the review into separate focused prompts - one for security and API design, another for business logic - each with dedicated examples, then combine findings before posting.

Prompt riêng theo concern giảm cạnh tranh giữa ví dụ security/API và logic quiz scoring; merge kết quả rồi kiểm tra lại recall từng nhóm.

#### Vì sao các phương án khác không phù hợp?

- **Upgrade to a more capable model tier, since its stronger reasoning will handle both concern types in a single prompt and eliminate the recall trade-off.**: Model mạnh hơn không bảo đảm loại hết trade-off đã đo.
- **Provide the full repository as context instead of just the changed files and surrounding code, giving the model deeper visibility into business logic.**: Toàn repo thêm nhiễu và chi phí mà chưa tách mục tiêu.
- **Replace the few-shot examples with a detailed checklist of specific logic edge cases to verify, such as division-by-zero in score calculation or grading thresholds.**: Checklist một prompt vẫn có thể cạnh tranh ưu tiên giữa nhóm.

**Tham khảo:**

- [Claude — Define success and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, its stronger reasoning, visibility into business, specific logic edge[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q233 · single choice · — not answered

Your CI pipeline must consume Claude's code review feedback programmatically to post inline comments on a GitHub pull request. How should you enforce the exact structural shape of the output?

- **A.** Inject a PostToolUse hook that formats the text output into a JSON object.
- **B.** Provide at least 10 few-shot examples of valid JSON structures in the system prompt.
- ✅ **C.** Add - -output-format json and supply the required structure via the --json-schema CLI flag.
- **D.** Use regex to parse the unstructured markdown text output returned by Claude.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add - -output-format json and supply the required structure via the --json-schema CLI flag.

Pipeline cần schema chính xác để tạo inline comments. --output-format json cung cấp vỏ kết quả máy đọc, còn --json-schema quy định cấu trúc nội dung; dùng cả hai để ứng dụng lấy dữ liệu có contract thay vì parse văn xuôi.

#### Vì sao các phương án khác không phù hợp?

- **Use regex to parse the unstructured markdown text output returned by Claude.**: Regex trên Markdown dễ gãy khi model đổi cách trình bày và không enforce schema.
- **Inject a PostToolUse hook that formats the text output into a JSON object.**: Hook định dạng sau không tự suy ra trường còn thiếu hay sửa cấu trúc nội dung đáng tin.
- **Provide at least 10 few-shot examples of valid JSON structures in the system prompt.**: Nhiều ví dụ cải thiện xác suất nhưng không thay cơ chế schema enforcement.

**Tham khảo:**

- [CLI reference](https://code.claude.com/docs/en/cli-reference)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**json, CLI, inline comments, unstructured markdown text, PostToolUse[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q234 · single choice · — not answered

Your code-review prompts include both implementation changes and the corresponding test file, but the review comments fail to identify untested code paths. The model correctly flags functions that have no tests at all, but it fails to recognize when conditional branches or error-handling paths within tested functions lack coverage. What is the most effective way to improve branch-level gap detection without overcomplicating the pipeline?

- **A.** Include few-shot examples showing code with an uncovered branch and the corresponding review comment identifying the missing test case.
- **B.** Implement a two-pass pipeline in which one model call extracts all conditional branches and another cross- references them against test assertions.
- **C.** Interleave the implementation and tests in the prompt, presenting each function immediately before its test cases.
- ✅ **D.** Add explicit instructions requiring Claude to enumerate every conditional branch and exception path, then verify that each path has a corresponding test assertion.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add explicit instructions requiring Claude to enumerate every conditional branch and exception path, then verify that each path has a corresponding test assertion.

Model nhận ra hàm chưa có test nhưng bỏ sót nhánh trong hàm đã được test. Yêu cầu liệt kê từng điều kiện và đường exception rồi đối chiếu assertion làm tiêu chí bao phủ cụ thể ngay trong một lượt, không cần thêm pipeline.

#### Vì sao các phương án khác không phù hợp?

- **Interleave the implementation and tests in the prompt, presenting each function immediately before its test cases.**: Đặt mã gần test giúp định vị nhưng không buộc kiểm tra từng nhánh.
- **Implement a two-pass pipeline in which one model call extracts all conditional branches and another cross- references them against test assertions.**: Hai lượt có thể làm được nhưng thêm độ phức tạp khi chỉ dẫn trực tiếp chưa được thử.
- **Include few-shot examples showing code with an uncovered branch and the corresponding review comment identifying the missing test case.**: Ví dụ minh họa có ích nhưng không quy định kiểm kê mọi nhánh trong mã hiện tại.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**explicit instructions requiring, function immediately before, extracts all conditional, corresponding review comment[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q235 · single choice · — not answered

Your codebase exploration tool stores session IDs to allow engineers to continue investigations across work sessions. An engineer spent an hour yesterday analyzing a legacy authentication module, building context about its architecture and dependencies. They want to continue today. The session ID is valid, but version control shows 3 of the 12 files the agent previously read were modified overnight by a teammate's merge. What approach best balances efficiency and accuracy?

- **A.** Resume the session and immediately have the agent re-read all 12 previously analyzed files to ensure complete alignment.
- **B.** Start a fresh session to ensure the agent works with current codebase state without stale assumptions from the previous day.
- **C.** Resume the session without informing the agent about the changed files, allowing it to naturally detect discrepancies during execution.
- ✅ **D.** Resume the session and inform the agent which specific files changed for targeted re-analysis while retaining context on the unchanged files.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Resume the session and inform the agent which specific files changed for targeted re-analysis while retaining context on the unchanged files.

Session lưu hiểu biết của hôm qua, còn ba file đã đổi cần bằng chứng mới. Resume rồi chỉ rõ file thay đổi cho phép đọc lại có mục tiêu, giữ phân tích còn đúng của chín file khác và cập nhật phụ thuộc liên quan.

#### Vì sao các phương án khác không phù hợp?

- **Resume the session and immediately have the agent re-read all 12 previously analyzed files to ensure complete alignment.**: Đọc lại cả 12 file tốn công khi đã biết phần thay đổi.
- **Resume the session without informing the agent about the changed files, allowing it to naturally detect discrepancies during execution.**: Không thông báo thay đổi khiến model có thể tiếp tục suy luận từ mã cũ.
- **Start a fresh session to ensure the agent works with current codebase state without stale assumptions from the previous day.**: Session mới bỏ cả hiểu biết vẫn còn đúng của phần không đổi.

**Tham khảo:**

- [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**re-analysis while retaining, previously, naturally detect discrepancies, current codebase state[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q236 · single choice · — not answered

Your content curation agent discovers articles, analyzes each for relevance, then adds selected articles to themed collections. With separate discover_articles(topic), analyze_article(id), and add_to_collection(article_id, collection_id) tools, you observe 18+ sequential tool calls per request, causing latency issues. The agent must make editorial judgments about which articles fit a collection's theme - this requires seeing all candidates with their analysis scores simultaneously to select a cohesive set. What tool composition best addresses efficiency while preserving editorial judgment?

- ✅ **A.** Create a discover_and_analyze(topic) composite tool that returns all candidates with their analysis scores, keeping add_to_collection separate for selective calls.
- **B.** Add a preview_curation(topic, collection_id) tool that shows what would be added based on predefined rules, with an approve_curation() tool to confirm.
- **C.** Create a curate_collection(topic, collection_id) tool that handles discovery, analysis, and selection internally using configurable quality thresholds.
- **D.** Keep all tools separate but implement response caching for analyze_article calls.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Create a discover_and_analyze(topic) composite tool that returns all candidates with their analysis scores, keeping add_to_collection separate for selective calls.

Các bước discovery và analysis có thể gom để trả một tập ứng viên đầy đủ, nhưng lựa chọn collection cần model so sánh tất cả điểm số cùng lúc. Giữ add_to_collection riêng bảo toàn quyết định biên tập, đồng thời giảm nhiều lời gọi lặp trước đó.

#### Vì sao các phương án khác không phù hợp?

- **Keep all tools separate but implement response caching for analyze_article calls.**: Cache giảm lặp nội dung nhưng không loại chuỗi nhiều lời gọi phân tích riêng.
- **Create a curate_collection(topic, collection_id) tool that handles discovery, analysis, and selection internally using configurable quality thresholds.**: Tool chọn bằng threshold nội bộ lấy mất quyền so sánh và chọn chủ đề của model.
- **Add a preview_curation(topic, collection_id) tool that shows what would be added based on predefined rules, with an approve_curation() tool to confirm.**: Preview theo quy tắc vẫn quyết định tập bài trước khi model thấy đủ ứng viên để lựa chọn.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**their analysis scores, keeping add_to_collection separate, implement response caching, configurable quality thresholds, preview_curation[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q237 · single choice · — not answered

Your control_device tool manages smart home devices through external APIs. When a device doesn't respond within the timeout period, the tool returns an error. Production logs show that the agent simply tells users "the device is not responding" without offering helpful next steps. Which error response structure would best enable the agent to provide useful follow-up?

- ✅ **A.** Set is_error: true with a message explaining the likely cause and suggesting troubleshooting steps the agent can offer the user.
- **B.** Set is_error: true with a structured technical error containing the device ID, timeout duration, and raw API response code for debugging purposes.
- **C.** Set is_error: false with an optimistic message indicating the command was dispatched successfully but device acknowledgment is still pending.
- **D.** Set is_error: true with a brief "Device offline" message and provide a separate tool the agent can call to retrieve context-specific troubleshooting suggestions.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Set is_error: true with a message explaining the likely cause and suggesting troubleshooting steps the agent can offer the user.

Người dùng cần bước tiếp theo, không chỉ biết timeout. Thông báo lỗi vừa giữ is_error:true vừa nêu nguyên nhân có khả năng và thao tác kiểm tra giúp agent đưa hướng dẫn hữu ích mà không giả vờ thiết bị đã nhận lệnh.

#### Vì sao các phương án khác không phù hợp?

- **Set is_error: true with a structured technical error containing the device ID, timeout duration, and raw API response code for debugging purposes.**: ID và mã lỗi hỗ trợ debug nhưng không đủ hướng dẫn người dùng xử lý.
- **Set is_error: true with a brief "Device offline" message and provide a separate tool the agent can call to retrieve context-specific troubleshooting suggestions.**: Tool gợi ý riêng có thể dùng nhưng thêm lời gọi khi thông tin phục hồi có thể trả cùng lỗi.
- **Set is_error: false with an optimistic message indicating the command was dispatched successfully but device acknowledgment is still pending.**: Báo thành công khi chưa có acknowledgment che giấu trạng thái chưa biết.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**suggesting troubleshooting steps, ID, API, response, context-specific troubleshooting suggestions, optimistic message indicating[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q238 · single choice · — not answered

Your conversation history includes two types of content: persistent story elements (character backgrounds, plot structure, world rules) that must remain consistent throughout, and extensive brainstorming discussion that's mostly ephemeral. After 40+ turns, you're hitting context limits and users report the assistant "forgets" established character traits, breaking narrative consistency. Which approach best ensures persistent story elements remain available to the model while reclaiming context space?

- ✅ **A.** Separate persistent story elements into a retained "story bible" section at context start, applying trimming or summarization only to brainstorming discussion.
- **B.** Apply a sliding-window approach keeping only the most recent 25 turns, relying on the model to infer earlier context from recent discussion flow.
- **C.** Store all history in a vector database and retrieve semantically similar passages for each new message, replacing conversation history with retrieved chunks.
- **D.** Summarize the entire conversation history into a condensed synopsis every 20 turns, replacing the full history to free up tokens.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Separate persistent story elements into a retained "story bible" section at context start, applying trimming or summarization only to brainstorming discussion.

Giữ thông tin nhân vật, luật thế giới, cốt truyện đã chốt trong phần story bible được giữ lại và nén riêng trao đổi động não tạm thời. Dữ kiện ổn định vẫn có dù cắt phần thảo luận xung quanh.

#### Vì sao các phương án khác không phù hợp?

- **Store all history in a vector database and retrieve semantically similar passages for each new message, replacing conversation history with retrieved chunks.**: Truy xuất tương đồng có thể bỏ ràng buộc nhân vật chỉ liên quan gián tiếp.
- **Apply a sliding-window approach keeping only the most recent 25 turns, relying on the model to infer earlier context from recent discussion flow.**: Cửa sổ chỉ gần đây bỏ đặc điểm đã chốt và không thể dựa suy luận để khôi phục canon chính xác.
- **Summarize the entire conversation history into a condensed synopsis every 20 turns, replacing the full history to free up tokens.**: Tóm tắt toàn lịch sử nhiều lần có thể trộn dữ kiện bền với ý tưởng thăm dò đã bỏ.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Separate persistent story, replacing conversation history, sliding-window approach keeping, entire conversation history[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q239 · single choice · — not answered

Your conversational AI tutor has a 2,800-token system prompt containing teaching methodology, persona guidelines, and detailed written instructions for adapting explanations to different proficiency levels. User testing reveals that in conversations exceeding 12 turns (approximately 4,000 tokens of conversation history), the assistant increasingly ignores the proficiency-adaptation guidelines, defaulting to intermediate-level explanations regardless of the learner's stated level. What's the most effective approach to ensure consistent adherence to these guidelines throughout extended conversations?

- **A.** After each assistant response, make a separate API call to evaluate whether the difficulty level matched the learner's profile, regenerating responses that don't align.
- **B.** Inject a condensed reminder of the proficiency requirements into the conversation as a system message every 4-5 turns.
- ✅ **C.** Replace the verbose proficiency guidelines with few-shot examples demonstrating appropriate responses at each proficiency level, showing concrete differences in vocabulary, complexity, and explanation depth.
- **D.** Restructure the system prompt to place the proficiency-adaptation rules in a clearly-marked final section immediately before the conversation history begins.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Replace the verbose proficiency guidelines with few-shot examples demonstrating appropriate responses at each proficiency level, showing concrete differences in vocabulary, complexity, and explanation depth.

Dùng ví dụ few-shot đối chiếu từ vựng, độ sâu, độ phức tạp ở từng mức người học. Ví dụ biến luật thích nghi dài, trừu tượng thành khác biệt quan sát được để model làm theo.

#### Vì sao các phương án khác không phù hợp?

- **Inject a condensed reminder of the proficiency requirements into the conversation as a system message every 4-5 turns.**: Nhắc system định kỳ thêm chữ lặp mà chưa làm rõ câu trả lời sơ cấp khác nâng cao thế nào.
- **Restructure the system prompt to place the proficiency-adaptation rules in a clearly-marked final section immediately before the conversation history begins.**: Di chuyển cùng luật dài chỉ đổi vị trí, không giải quyết thiếu minh họa hành vi cụ thể.
- **After each assistant response, make a separate API call to evaluate whether the difficulty level matched the learner's profile, regenerating responses that don't align.**: Bộ đánh giá riêng và sinh lại tăng độ trễ, chi phí sau từng phản hồi.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**demonstrating appropriate responses, proficiency requirements into, proficiency-adaptation, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q240 · single choice · — not answered

Your conversational assistant frequently generates multiple clarifying questions when users make ambiguous requests. When a user asks "Can you help me with the report?", the assistant responds: "I'd be happy to help! Could you tell me: 1) Which report? 2) What kind of help—drafting, reviewing, or formatting? 3) What's your deadline?" User analytics show a 40% conversation abandonment rate after these multi-question responses. What's the most effective way to reduce friction while appropriately handling ambiguity?

- **A.** Create a lookup table of common request patterns with predefined default interpretations, having the assistant respond with those defaults without stating the assumptions made.
- **B.** Add a preprocessing step using a smaller model to classify request ambiguity on a 1-5 scale, routing high- ambiguity requests to a clarification dialog and low-ambiguity requests directly to the assistant.
- **C.** Limit the assistant to one clarifying question per turn, using conversation history to accumulate answers over multiple exchanges rather than requesting everything upfront.
- ✅ **D.** Modify the system prompt to instruct the assistant to make reasonable assumptions from available context, state those assumptions explicitly, and offer to adjust if the interpretation is wrong.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Modify the system prompt to instruct the assistant to make reasonable assumptions from available context, state those assumptions explicitly, and offer to adjust if the interpretation is wrong.

Với hỗ trợ báo cáo có thể điều chỉnh, suy ra bước bắt đầu hợp lý từ ngữ cảnh, công bố giả định và mời sửa. Nhờ đó có tiến triển hữu ích mà không hỏi mọi chi tiết trước khi giúp.

#### Vì sao các phương án khác không phù hợp?

- **Limit the assistant to one clarifying question per turn, using conversation history to accumulate answers over multiple exchanges rather than requesting everything upfront.**: Mỗi lượt một câu có thể kéo cùng gánh nặng thu thập qua nhiều lượt thay vì giảm.
- **Add a preprocessing step using a smaller model to classify request ambiguity on a 1-5 scale, routing high- ambiguity requests to a clarification dialog and low-ambiguity requests directly to the assistant.**: Bộ phân loại mơ hồ thêm phức tạp trước khi thử cải thiện trực tiếp hành vi assistant.
- **Create a lookup table of common request patterns with predefined default interpretations, having the assistant respond with those defaults without stating the assumptions made.**: Mặc định theo mẫu không công bố che giả định và sai khi người dùng muốn kiểu giúp khác.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**state those assumptions explicitly, conversation, low-ambiguity requests directly, predefined default interpretations[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q241 · single choice · — not answered

Your CRM agent's delete_contact tool handles requests like "delete the duplicate entry for Acme Corp." The database contains similarly named records (e.g., "Acme Corp," "Acme Corporation," "ACME Corp Inc."), and analytics show 8% of deletions are reversed within 24 hours due to misidentified records. Users have also complained that the current multi-step confirmation flow adds too much friction to routine cleanup tasks. Which approach most effectively reduces the error rate while maintaining workflow efficiency?

- **A.** Require users to supply the exact record ID from the CRM Interface rather than using natural language references to contact names.
- **B.** Implement soft-delete with a 30-day recovery window so users can undo mistakes without slowing down the deletion workflow.
- **C.** Deploy automated duplicate detection that identifies and merges probable duplicates, removing the need for manual deletion requests.
- ✅ **D.** Present matched records with differentiating fields and require single-click confirmation of the intended target before executing deletion.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Present matched records with differentiating fields and require single-click confirmation of the intended target before executing deletion.

Hiển thị các liên hệ khớp kèm trường phân biệt và yêu cầu một lần xác nhận đúng bản ghi. Cách này giải quyết mơ hồ danh tính ngay trước xóa mà không kéo dài chuỗi xác nhận.

#### Vì sao các phương án khác không phù hợp?

- **Require users to supply the exact record ID from the CRM Interface rather than using natural language references to contact names.**: Bắt nhập mã CRM chuyển việc tra cứu sang người dùng và tăng ma sát cho dọn dẹp thường lệ.
- **Deploy automated duplicate detection that identifies and merges probable duplicates, removing the need for manual deletion requests.**: Tự gộp trùng thay đổi thao tác yêu cầu và có thể gộp các tổ chức riêng nhưng gần tên.
- **Implement soft-delete with a 30-day recovery window so users can undo mistakes without slowing down the deletion workflow.**: Xóa mềm giảm thiệt hại của lỗi nhưng không giảm nhận diện nhầm trước khi xóa.

**Tham khảo:**

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**require single-click confirmation, ID, CRM Interface, CRM, automated duplicate detection, 30-day recovery window[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q242 · single choice · — not answered

Your development team is using Claude Code to automate test generation across a large codebase. However, developers are frequently rejecting the generated test suites because Claude creates a high volume of trivial assertions or tests that merely maximize line coverage without validating meaningful behavioral logic or edge cases. You want to guide Claude to generate high-quality, production-ready tests directly without introducing high latency or modifying the core pipeline script. Which strategy best ensures that high-quality, meaningful tests are generated in the first place?

- **A.** Restrict test generation to directories where historical quality metrics show higher acceptance rates, disabling it for areas where generated tests consistently require heavy editing.
- ✅ **B.** Document testing standards in CLAUDE.md including valuable test criteria, available fixtures with intended use cases, and examples distinguishing meaningful behavioral tests from trivial assertions.
- **C.** Add post-generation coverage analysis that automatically filters out any generated test that doesn't increase line coverage beyond what existing tests provide.
- **D.** Implement a two-phase generation where a second Claude call scores each test against quality criteria, filtering out low-scoring tests before presenting results to developers.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Document testing standards in CLAUDE.md including valuable test criteria, available fixtures with intended use cases, and examples distinguishing meaningful behavioral tests from trivial assertions.

Đề muốn nâng chất lượng ngay khi sinh test mà không thêm lượt model. CLAUDE.md chứa tiêu chí test có ý nghĩa, fixtures và ví dụ tốt/xấu cung cấp ngữ cảnh lặp lại để model kiểm tra hành vi thay vì chỉ tăng coverage.

#### Vì sao các phương án khác không phù hợp?

- **Restrict test generation to directories where historical quality metrics show higher acceptance rates, disabling it for areas where generated tests consistently require heavy editing.**: Ngừng sinh ở vùng khó né vấn đề chứ không dạy tiêu chí test.
- **Add post-generation coverage analysis that automatically filters out any generated test that doesn't increase line coverage beyond what existing tests provide.**: Tăng coverage không chứng minh test phát hiện lỗi hành vi.
- **Implement a two-phase generation where a second Claude call scores each test against quality criteria, filtering out low-scoring tests before presenting results to developers.**: Lượt chấm thứ hai thêm latency trái ràng buộc của đề.

**Tham khảo:**

- [How Claude remembers your project](https://code.claude.com/docs/en/memory)
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**CLAUDE, directories where historical, post-generation coverage analysis[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q243 · single choice · — not answered

Your document extraction tool uses ML models to extract invoice fields (vendor, amount, date). The models return confidence scores (0.0-1.0) for each extracted field. In production, you observe: (1) the agent proceeds with low-confidence extractions that are incorrect 23% of the time, and (2) the agent requests unnecessary human review for 31% of extractions that were actually correct. How should you restructure the tool's output?

- **A.** Compute an aggregate extraction quality score across all fields and return it alongside the extracted values. Include a text summary describing the overall extraction reliability.
- ✅ **B.** Return fields with confidence scores, plus a requires_review boolean computed using your tested confidence thresholds, along with a review_reasons array explaining which fields triggered review.
- **C.** Return fields with their raw confidence scores and add detailed few-shot examples to your system prompt demonstrating how to interpret different confidence ranges and when to request human review.
- **D.** Return fields organized into verified and needs_verification objects based on confidence thresholds.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return fields with confidence scores, plus a requires_review boolean computed using your tested confidence thresholds, along with a review_reasons array explaining which fields triggered review.

Trả confidence từng trường kèm requires_review và review_reasons theo trường, tính từ ngưỡng đã thử nghiệm. Quy tắc quyết định rõ và lặp lại được thay vì để agent diễn giải lại số thô.

#### Vì sao các phương án khác không phù hợp?

- **Return fields with their raw confidence scores and add detailed few-shot examples to your system prompt demonstrating how to interpret different confidence ranges and when to request human review.**: Ví dụ vẫn để từng quyết định duyệt phụ thuộc diễn giải xác suất của confidence thô.
- **Compute an aggregate extraction quality score across all fields and return it alongside the extracted values. Include a text summary describing the overall extraction reliability.**: Điểm tổng có thể che số tiền hoặc nhà cung cấp ít chắc chắn sau các trường khác tốt.
- **Return fields organized into verified and needs_verification objects based on confidence thresholds.**: Nhóm verified/needs_verification có ích nhưng thiếu lý do duyệt rõ và có thể gợi độ chắc chắn vượt bằng chứng confidence.

**Tham khảo:**

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**confidence scores, overall extraction reliability, needs_verification objects based[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q244 · single choice · — not answered

Your documents (query) tool returns results as "Found 3 documents: Q2 Budget Proposal, Q2 Budget Forecast, Annual Review". You want the agent to document (4, multi) and doc (24, multi). What return format would best enable these multi-step workflows?

- **A.** A JSON array of document titles extracted from the search results.
- **B.** More detailed human-readable descriptions including the size and authors.
- **C.** URLs that users can click to open the document in their browser.
- ✅ **D.** Structured data containing document IDs and metadata for each result.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Structured data containing document IDs and metadata for each result.

Mã tài liệu và metadata có cấu trúc tạo tham chiếu ổn định để công cụ sau truy xuất hoặc so sánh đúng bản ghi. Chỉ tên tài liệu dễ mơ hồ.

#### Vì sao các phương án khác không phù hợp?

- **URLs that users can click to open the document in their browser.**: URL bấm mở trình duyệt phục vụ người dùng nhưng chưa chắc cấp mã tài liệu mà công cụ sau yêu cầu.
- **A JSON array of document titles extracted from the search results.**: Mảng tên đã có cấu trúc nhưng vẫn thiếu mã ổn định để gọi bước tiếp không mơ hồ.
- **More detailed human-readable descriptions including the size and authors.**: Mô tả dài hơn thêm ngữ cảnh nhưng không tạo mã tài liệu để công cụ định địa chỉ.

**Cần xem lại:** Đề bị hỏng rõ ở đoạn thao tác tiếp theo; mã và metadata là hướng hợp lý nhưng cần khôi phục chính xác luồng yêu cầu.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**document, IDs, URLs, A JSON, human-readable descriptions including[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q245 · single choice · — not answered

Your expense reimbursement agent processes employee requests using a process reimbursement tool. 

Company policy requires that **reimbursements above $500** must be approved before funds are disbursed. 

The agent handles hundreds of requests daily, and you need the threshold enforcement to be tamper-proof regardless of how the agent is prompted ensures the **$500 approval threshold** cannot be bypassed?

- **A.** Implement the threshold check in a PreToolUse hook that inspects the amount parameter before process reimbursement executes. If the amount exceeds $500, the hook modifies the context to add a requires approval: true flag, which the tool checks before disbursing.
- **B.** Provide two tools: auto reimburse (hard-coded limit of $500) and manager approval. Include detailed system prompt instructions telling the agent to check the amount and use the appropriate tool. Add a Post ToolUse hook that logs which tool was called for auditing.
- ✅ **C.** The process reimbursement tool accepts amount and details, and internally enforces the threshold; amounts $500 are auto-disbursed and the tool returns a success confirmation. Amounts >$500 cause the tool to create a pending approval request and return a status indicating manager review is pending.
- **D.** The process reimbursement tool accepts an approved by manager parameter. The system prompt instructs the agent to only set this to true after confirming that a manager approved the request. A nightly audit script reviews all reimbursements where approved by manager was set to true.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The process reimbursement tool accepts amount and details, and internally enforces the threshold; amounts $500 are auto-disbursed and the tool returns a success confirmation. Amounts >$500 cause the tool to create a pending approval request and return a status indicating manager review is pending.

Thực thi ngưỡng số tiền trong công cụ hoàn chi trước giải ngân, dùng trạng thái ủy quyền đáng tin thay vì lời khẳng định phê duyệt do mô hình đưa vào. Trả trạng thái chờ duyệt cho khoản trên $500 làm quy tắc độc lập với tuân thủ prompt; triển khai được đưa ra vẫn bỏ sót đúng $500.

#### Vì sao các phương án khác không phù hợp?

- **The process reimbursement tool accepts an approved by manager parameter. The system prompt instructs the agent to only set this to true after confirming that a manager approved the request. A nightly audit script reviews all reimbursements where approved by manager was set to true.**: Mô hình có thể tự đặt Boolean phê duyệt; kiểm toán ban đêm chỉ phát hiện sau khi tiền có thể đã chuyển.
- **Provide two tools: auto reimburse (hard-coded limit of $500) and manager approval. Include detailed system prompt instructions telling the agent to check the amount and use the appropriate tool. Add a Post ToolUse hook that logs which tool was called for auditing.**: Giới hạn cứng ở một công cụ có ích, nhưng định tuyến bằng prompt cộng log sau thực thi không xác định phê duyệt đã kiểm chứng trước mọi đường giải ngân khác.
- **Implement the threshold check in a PreToolUse hook that inspects the amount parameter before process reimbursement executes. If the amount exceeds $500, the hook modifies the context to add a requires approval: true flag, which the tool checks before disbursing.**: Cờ trong ngữ cảnh không phải phê duyệt quản lý đã kiểm chứng; hook trước thực thi phải chặn hoặc dùng trạng thái duyệt đáng tin, không chỉ chú thích ngữ cảnh.

**Ghi chú review:** Chính sách nói trên $500, nhưng công cụ được chọn chỉ mô tả $500 và >$500. Cần quy định đúng $500 và xác minh phê duyệt đáng tin.

**Tham khảo:**

- [MCP tools specification](%5C%22https%3A//modelcontextprotocol.io/specification/2025-03-26/server/tools%5C%22)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**process reimbursement tool, Post ToolUse, PreToolUse, true flag, which the tool checks before disbursing.[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q246 · single choice · — not answered

Your expense reimbursement agent processes employee requests using a process reimbursement tool. Company policy requires that reimbursements above $500 must be approved before funds are disbursed. The agent handles hundreds of requests daily, and you need the threshold enforcement to be tamper-proof regardless of how the agent is prompted ensures the $500 approval threshold cannot be bypassed?

- ✅ **A.** The process reimbursement tool accepts amount and details, and internally enforces the threshold; amounts $500 are auto-disbursed and the tool returns a success confirmation. Amounts >$500 cause the tool to create a pending approval request and return a status indicating manager review is pending.
- **B.** Implement the threshold check in a PreToolUse hook that inspects the amount parameter before process reimbursement executes. If the amount exceeds $500, the hook modifies the context to add a requires approval: true flag, which the tool checks before disbursing.
- **C.** The process reimbursement tool accepts an approved by manager parameter. The system prompt instructs the agent to only set this to true after confirming that a manager approved the request. A nightly audit script reviews all reimbursements where approved by manager was set to true.
- **D.** Provide two tools: auto reimburse (hard-coded limit of $500) and manager approval. Include detailed system prompt instructions telling the agent to check the amount and use the appropriate tool. Add a Post ToolUse hook that logs which tool was called for auditing.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The process reimbursement tool accepts amount and details, and internally enforces the threshold; amounts $500 are auto-disbursed and the tool returns a success confirmation. Amounts >$500 cause the tool to create a pending approval request and return a status indicating manager review is pending.

Kiểm tra ngưỡng tiền ngay trong hàm hoàn phí trước giải ngân; vượt ngưỡng thì tạo yêu cầu quản lý duyệt và trả trạng thái chờ. Model không bỏ qua được kiểm tra nằm ngoài quyền điều khiển của nó.

#### Vì sao các phương án khác không phù hợp?

- **The process reimbursement tool accepts an approved by manager parameter. The system prompt instructs the agent to only set this to true after confirming that a manager approved the request. A nightly audit script reviews all reimbursements where approved by manager was set to true.**: Cờ duyệt do model đặt cộng kiểm toán ban đêm phát hiện quá muộn và có thể được đặt khi chưa duyệt thật.
- **Provide two tools: auto reimburse (hard-coded limit of $500) and manager approval. Include detailed system prompt instructions telling the agent to check the amount and use the appropriate tool. Add a Post ToolUse hook that logs which tool was called for auditing.**: Hai tên công cụ và log sau thực thi tự chúng chưa tạo đường duyệt quản lý đã xác minh.
- **Implement the threshold check in a PreToolUse hook that inspects the amount parameter before process reimbursement executes. If the amount exceeds $500, the hook modifies the context to add a requires approval: true flag, which the tool checks before disbursing.**: Thêm cờ vào ngữ cảnh yếu hơn xác minh duyệt ở máy chủ; model có thể hiểu sai ngữ cảnh.

**Cần xem lại:** Lựa chọn được khóa bỏ sót đúng $500 vì chỉ ghi và >. Đề bị cắt; cần làm rõ biên bao gồm mà không tự đổi khóa.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**process reimbursement tool, Post ToolUse, PreToolUse, true flag, which the tool checks before disbursing.[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q247 · single choice · — not answered

Your extraction pipeline processes contracts that frequently include amendments. When a contract contains both original terms and later amendments (e.g., original clause specifies "30-day payment terms" while Amendment 1 changes this to "45 days"), the model inconsistently extracts one value or the other with no indication of which applies. What's the most effective approach to improve extraction accuracy for documents with amendments?

- **A.** Implement post-extraction validation using pattern matching to detect amendments and flag those extractions for manual review.
- **B.** Add prompt instructions to always extract the most recent amendment value and ignore superseded original terms.
- ✅ **C.** Redesign the schema so amended fields capture multiple values, each with source location and effective date.
- **D.** Preprocess documents with a classifier that identifies and removes superseded sections before the main extraction step.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Redesign the schema so amended fields capture multiple values, each with source location and effective date.

Lưu giá trị gốc và giá trị sửa đổi kèm vị trí nguồn, ngày hiệu lực. Giữ xuất xứ giúp xác định điều khoản áp dụng mà không âm thầm bỏ bằng chứng khác.

#### Vì sao các phương án khác không phù hợp?

- **Preprocess documents with a classifier that identifies and removes superseded sections before the main extraction step.**: Xóa sớm phần hết hiệu lực có thể phân loại sai và làm mất dấu vết kiểm tra.
- **Implement post-extraction validation using pattern matching to detect amendments and flag those extractions for manual review.**: Dò mẫu báo vấn đề sau trích xuất nhưng không biểu đạt giá trị nào áp dụng khi nào.
- **Add prompt instructions to always extract the most recent amendment value and ignore superseded original terms.**: Luôn lấy sửa đổi mới nhất giả định nó ghi đè mọi trường liên quan và làm mất điều khoản lịch sử.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**fields capture multiple, removes superseded sections, Implement post-extraction validation, ignore superseded original[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q248 · single choice · — not answered

Your extraction pipeline processes invoices and extracts line items, subtotals, tax amounts, and grand totals. During evaluation, you discover that in 18% of extractions, the sum of extracted line item amounts doesn't match the extracted grand total—sometimes due to OCR errors in the source document, sometimes due to extraction mistakes by the model. Downstream accounting systems reject records with mismatched totals. What's the most effective approach to improve extraction reliability?

- ✅ **A.** Add a "calculated total" field where the model sums extracted line items alongside a "stated_total" field. Flag records for human review when values differ.
- **B.** Extract line items and totals independently, then use a separate validation model to reconcile discrepancies by determining which extracted values are most likely correct.
- **C.** Add few-shot examples demonstrating invoices where extracted line items sum correctly to the stated total, encouraging the model to produce mathematically consistent extractions.
- **D.** Implement post-processing that automatically adjusts line item amounts proportionally when their sum doesn't match the stated total.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add a "calculated total" field where the model sums extracted line items alongside a "stated_total" field. Flag records for human review when values differ.

Tách stated_total khỏi tổng tính lại và chuyển sai lệch sang duyệt. Cách này bộc lộ mâu thuẫn OCR mà không sửa bằng chứng chỉ để khớp; nên dùng phép tính xác định trong ứng dụng để tính tổng.

#### Vì sao các phương án khác không phù hợp?

- **Extract line items and totals independently, then use a separate validation model to reconcile discrepancies by determining which extracted values are most likely correct.**: Model thứ hai chọn số có vẻ đúng có thể che bất định khi thiếu bằng chứng nguồn quyết định.
- **Add few-shot examples demonstrating invoices where extracted line items sum correctly to the stated total, encouraging the model to produce mathematically consistent extractions.**: Ví dụ cộng đúng không giải quyết lỗi OCR hoặc mâu thuẫn phép tính của từng hóa đơn.
- **Implement post-processing that automatically adjusts line item amounts proportionally when their sum doesn't match the stated total.**: Điều chỉnh tỷ lệ tạo tiền dòng mới thay vì giữ hóa đơn và báo sai lệch.

**Cần xem lại:** Khóa yêu cầu model tính; đối soát thực tế nên dùng phép tính xác định và xét quy tắc thuế/giảm giá/vận chuyển trước khi báo sai lệch.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**model sums extracted, OCR, separate validation model, mathematically consistent extractions, item amounts proportionally[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q249 · single choice · — not answered

Your extraction pipeline processes restaurant menus and must output structured JSON with fields for item names, descriptions, prices, and dietary tags. Some menus use inconsistent formatting—prices as "$12" vs "12.00", dietary info as icons vs text. What's the most reliable approach?

- ✅ **A.** Define a strict output schema and include format normalization rules in your prompt.
- **B.** Extract data as-is and normalize formats in post-processing code after Claude returns.
- **C.** Use separate extraction calls for each field to ensure consistent handling of each type.
- **D.** Request multiple extraction attempts per document and select the most common format.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Define a strict output schema and include format normalization rules in your prompt.

Dùng schema đích strict cho cấu trúc trường và luật prompt rõ để chuẩn hóa giá, nhãn ăn kiêng. Schema kiểm biểu diễn; hướng dẫn ánh xạ bằng chứng menu đa dạng sang biểu diễn đó.

#### Vì sao các phương án khác không phù hợp?

- **Extract data as-is and normalize formats in post-processing code after Claude returns.**: Hậu xử lý chuẩn hóa được giá nhưng bước trích không ràng buộc có thể đã bỏ hoặc hiểu sai icon ăn kiêng.
- **Use separate extraction calls for each field to ensure consistent handling of each type.**: Gọi riêng từng trường tăng chi phí và có thể mất liên hệ món với thuộc tính.
- **Request multiple extraction attempts per document and select the most common format.**: Định dạng sinh phổ biến nhất không chứng minh giá trị trích khớp menu.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**include format normalization, post-processing code after, extraction[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q250 · single choice · — not answered

Your extraction system implements automatic retries when validation fails. On each retry, the specific validation error is appended to the prompt. This retry-with-error-feedback approach resolves most failures within 2-3 attempts. For which failure pattern would additional retries be LEAST effective?

- ✅ **A.** The model extracts "et al." for co-authors when the full list exists only in an external document not in the input
- **B.** The model extracts citation counts as locale-formatted strings ("1234") when the schema requires integers
- **C.** The model extracts dates as ISO 8601 datetime strings ("2003-03-15T00:00:00Z") when the schema requires only the date portion.
- **D.** The model extracts keywords as a nested object organized by category when the schema requires a flat array of strings

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The model extracts "et al." for co-authors when the full list exists only in an external document not in the input

Retry không lấy được danh sách đồng tác giả đầy đủ nếu thông tin đó không nằm trong tài liệu đã cấp. Phải thêm hoặc truy xuất bằng chứng ngoài thay vì để model đoán.

#### Vì sao các phương án khác không phù hợp?

- **The model extracts citation counts as locale-formatted strings ("1234") when the schema requires integers**: Sai định dạng chuỗi thành số nguyên thường sửa được khi có lỗi validation cụ thể.
- **The model extracts dates as ISO 8601 datetime strings ("2003-03-15T00:00:00Z") when the schema requires only the date portion.**: Yêu cầu chỉ ngày có thể đáp ứng bằng bỏ phần giờ đã có khi retry được hướng dẫn.
- **The model extracts keywords as a nested object organized by category when the schema requires a flat array of strings**: Làm phẳng đối tượng từ khóa đã có là biến đổi dữ liệu sẵn, nên phản hồi có thể giúp.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**external document not, extracts citation counts, validation, 8601 datetime strings, model extracts keywords[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q251 · single choice · — not answered

Your extraction system parses e-commerce product descriptions to extract specifications like dimensions, weight, and materials into JSON. Despite having a well-defined schema, the model inconsistently extracts the "materials" field—sometimes returning "cotton blend", other times "Cotton/Polyester mix", and occasionally omitting the field when material information is clearly present in the source. What's the most effective way to improve extraction consistency?

- **A.** Switch to a more capable model tier since inconsistent extraction indicates insufficient model capability
- ✅ **B.** Add few-shot examples showing 2-3 complete Input-output pairs with standardized material description formats
- **C.** Make the "materials" field required instead of optional in the schema to force the model to always extract a value
- **D.** Set temperature to 0 to eliminate randomness and ensure deterministic outputs

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add few-shot examples showing 2-3 complete Input-output pairs with standardized material description formats

Cho ví dụ đầu vào–đầu ra đầy đủ chuẩn hóa cách ghi vật liệu nhất quán và trích điều thực có. Schema kiểm dạng, còn ví dụ dạy quy ước ngữ nghĩa mong muốn.

#### Vì sao các phương án khác không phù hợp?

- **Set temperature to 0 to eliminate randomness and ensure deterministic outputs**: Temperature 0 không định nghĩa “cotton blend” và “Cotton/Polyester mix” nên biểu diễn chung ra sao.
- **Switch to a more capable model tier since inconsistent extraction indicates insufficient model capability**: Model mạnh hơn có thể giúp nhưng điều đang thiếu là quy ước trích, chưa chứng minh thiếu năng lực.
- **Make the "materials" field required instead of optional in the schema to force the model to always extract a value**: Bắt buộc materials có thể ép có giá trị mà không dạy định dạng và dễ thúc đẩy bịa khi nguồn thiếu.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**standardized material description, ensure deterministic outputs, Polyester mix, inconsistent extraction indicates, field required instead[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q252 · single choice · — not answered

Your extraction system processes two document types: standard monthly reports (archived after processing) and urgent exception reports (must trigger business alerts within 30 minutes of receipt). 

Both use the same JSON schema. 

You want to minimize API costs while meeting latency requirements. 

How should you architect the processing pipeline?

- **A.** Queue all documents and submit hourly batches, flagging urgent documents for expedited handling when batch results return.
- ✅ **B.** Route standard reports to the Batch API for 50% cost savings, and route urgent exception reports to the real-time Messages API.
- **C.** Submit all documents to the Batch API with custom_ids for tracking. When results arrive, immediately process urgent documents and trigger delayed alerts for exceptions.
- **D.** Submit all documents to the real-time Messages API to ensure consistent processing latency across document types.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Route standard reports to the Batch API for 50% cost savings, and route urgent exception reports to the real-time Messages API.

Phân luồng báo cáo thường sang batch và ngoại lệ sang realtime dùng chiết khấu khi chịu được độ trễ, vẫn xử lý cảnh báo trong 30 phút.

#### Vì sao các phương án khác không phù hợp?

- **Submit all documents to the Batch API with custom_ids for tracking. When results arrive, immediately process urgent documents and trigger delayed alerts for exceptions.**: Batch không bảo đảm trả kết quả trong 30 phút cho hồ sơ khẩn.
- **Submit all documents to the real-time Messages API to ensure consistent processing latency across document types.**: Realtime mọi hồ sơ bỏ khoản tiết kiệm của báo cáo thường.
- **Queue all documents and submit hourly batches, flagging urgent documents for expedited handling when batch results return.**: Chỉ chờ batch theo giờ đã vượt hạn 30 phút trước xử lý.

**Tham khảo:**

- [Claude — Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Batch API, urgent exception reports, Messages API, flagging urgent documents[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q253 · single choice · — not answered

Your extraction system uses tool_use with a JSON schema containing 12 fields and detailed descriptions, totaling approximately 2,500 tokens for the complete tool definition. Processing documents under 150K tokens yields 98% accuracy. For documents between 175-190K tokens, accuracy drops to 71%, with information from the final third consistently missed. The model's context window is 200K tokens. What is the most likely cause?

- **A.** Very long documents exceed the model's effective attention span regardless of context limits, causing accuracy degradation for content farther from the prompt instructions.
- **B.** The model distributes attention proportionally across input length, causing fields mentioned only once near the document's end to receive insufficient processing focus.
- ✅ **C.** Tool definitions consume input context tokens. Combined with system prompts and document content, the total approaches the context limit, degrading end-of-document processing.
- **D.** Schemas exceeding 8-10 fields increase decision complexity during parameter generation, reducing extraction accuracy independent of document length.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Tool definitions consume input context tokens. Combined with system prompts and document content, the total approaches the context limit, degrading end-of-document processing.

Schema công cụ, hướng dẫn hệ thống, tài liệu và ngân sách đầu ra dùng chung giới hạn ngữ cảnh. Cần đo tổng trước khi quy lỗi schema 12 trường. Đầu vào gần giới hạn có thể góp phần nhưng các số đã cho chưa chứng minh tràn hay giải thích mọi lỗi ngữ cảnh dài.

#### Vì sao các phương án khác không phù hợp?

- **Very long documents exceed the model's effective attention span regardless of context limits, causing accuracy degradation for content farther from the prompt instructions.**: Giới hạn chú ý với tài liệu dài là khả dĩ nhưng “bất kể giới hạn ngữ cảnh” bỏ qua ngân sách token chung.
- **The model distributes attention proportionally across input length, causing fields mentioned only once near the document's end to receive insufficient processing focus.**: Phân bổ chú ý tỷ lệ chiều dài không phải cơ chế đã chứng minh lý do bỏ sót một phần ba cuối.
- **Schemas exceeding 8-10 fields increase decision complexity during parameter generation, reducing extraction accuracy independent of document length.**: Ngưỡng hỏng phổ quát 8–10 trường không có cơ sở và mâu thuẫn kết quả tốt với tài liệu ngắn.

**Cần xem lại:** 190 K token tài liệu cộng schema 2,5 K vẫn có thể nằm trong 200 K; cần đo token hệ thống/đầu ra và thử có kiểm soát trước khi kết luận nguyên nhân.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**degrading end-of-document processing, causing accuracy degradation, distributes attention proportionally, extraction[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q254 · single choice · — not answered

Your extraction uses tool use with a JSON schema where property_type is defined as an enum: ['house', 'apartment', "condo", "townhouse"]. After deployment, 8% of extractions fall schema validation. Investigation reveals listings mention many uncommon property types—"studio", "loft", "duplex", "mobile home", "tiny house", "converted warehouse"—and new types continue appearing regularly. What's the most effective long-term solution?

- **A.** Add few-shot examples to your prompt demonstrating how to map unexpected property types to the closest existing enum value.
- ✅ **B.** Add an "other" value to your enum with a separate property_type_detail string field for specifics when "other" is selected.
- **C.** Continuously expand the enum to include newly observed property types and add monitoring for additional edge cases.
- **D.** Change property_type from an enum to a free-form string and implement a normalization step in post- processing.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add an "other" value to your enum with a separate property_type_detail string field for specifics when "other" is selected.

Thêm nhóm other ổn định và trường chi tiết cho loại bất động sản hiếm trong nguồn. Cách này giữ phân loại dự đoán được nhưng vẫn lưu loại mới mà không sửa enum mãi.

#### Vì sao các phương án khác không phù hợp?

- **Change property_type from an enum to a free-form string and implement a normalization step in post- processing.**: Loại tự do cộng chuẩn hóa có thể dùng nhưng chuyển nhất quán sang bước khác và mất ràng buộc nhóm ngay đầu.
- **Add few-shot examples to your prompt demonstrating how to map unexpected property types to the closest existing enum value.**: Ép loại lạ vào nhóm gần nhất có thể làm sai ý loft hoặc duplex thay vì giữ nghĩa nguồn.
- **Continuously expand the enum to include newly observed property types and add monitoring for additional edge cases.**: Mở rộng enum liên tục đòi sửa schema mãi và không dự đoán được mọi loại mới.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**separate property_type_detail string, Change property_type, property types, newly observed property[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q255 · single choice · — not answered

Your fitness coaching assistant uses a system prompt with detailed conditional logic: "If the user mentions being a beginner, provide step-by-step form instructions. If they use terms like 'progressive overload' or 'superset', respond concisely. If they ask about injury history, always recommend consulting a physician." During evaluation, you find the assistant correctly adapts to explicit expertise declarations but struggles when users don't clearly state their level—often defaulting to overly detailed responses regardless of contextual cues like technical terminology. Which change to the system prompt would most directly address this failure to pick up on implicit expertise signals?

- ✅ **A.** Replace most conditionals with a general principle: "Adapt explanation depth to match user expertise, mirroring their terminology." Keep only the safety-critical conditional about injury consultations.
- **B.** Implement a pre-conversation intake that asks users to rate their experience level, then inject that rating into the system prompt as context for all subsequent responses.
- **C.** Add more conditional branches to cover additional expertise signals, such as "If user mentions specific rep ranges or asks about periodization, treat as advanced."
- **D.** Add an explicit instruction for the model to ask a clarifying question about experience level whenever the user's expertise isn't immediately clear from their first message.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Replace most conditionals with a general principle: "Adapt explanation depth to match user expertise, mirroring their terminology." Keep only the safety-critical conditional about injury consultations.

Nêu nguyên tắc thích nghi theo năng lực và thuật ngữ được thể hiện, vẫn giữ quy tắc an toàn về chấn thương. Cách này xử lý tín hiệu ngầm mà không phải liệt kê vô hạn từ khóa.

#### Vì sao các phương án khác không phù hợp?

- **Add an explicit instruction for the model to ask a clarifying question about experience level whenever the user's expertise isn't immediately clear from their first message.**: Luôn hỏi trình độ trước tăng ma sát dù từ vựng đã cho tín hiệu hữu ích.
- **Implement a pre-conversation intake that asks users to rate their experience level, then inject that rating into the system prompt as context for all subsequent responses.**: Đánh giá đầu vào thêm thủ tục và có thể lỗi thời khi nhu cầu đổi theo chủ đề.
- **Add more conditional branches to cover additional expertise signals, such as "If user mentions specific rep ranges or asks about periodization, treat as advanced."**: Thêm nhánh mở rộng danh sách từ khóa dễ vỡ mà không dạy suy trình độ từ ngữ cảnh.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**safety-critical conditional about, clarifying question about, all subsequent responses, expertise signals[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q256 · single choice · — not answered

Your home renovation planning assistant uses a system prompt defining an expert contractor persona with specific guidelines: always ask about budget, suggest alternatives at multiple price points, and confirm timeline requirements. During testing, responses follow these guidelines for turns 1-4, but by turn 7, the assistant gives generic advice without asking about budget or timeline. The conversation totals only 2,500 tokens. What is the most likely cause?

- **A.** System prompts only establish initial behavior and don't persist across all turns.
- **B.** The system prompt is only sent with the first API request.
- **C.** The model's attention on system prompt instructions naturally weakens as turns accumulate.
- ✅ **D.** The assistant's accumulated responses are diluting the system prompt's influence.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The assistant's accumulated responses are diluting the system prompt's influence.

Khóa nguồn cho rằng các phản hồi assistant tích lũy cạnh tranh với persona yêu cầu. Đây là lỗi prompt khả dĩ nhưng triệu chứng cũng phù hợp việc bỏ system ở các yêu cầu không trạng thái sau.

#### Vì sao các phương án khác không phù hợp?

- **System prompts only establish initial behavior and don't persist across all turns.**: Hướng dẫn system có thể gửi ở mọi yêu cầu, không có quy tắc hết hiệu lực sau bước đầu.
- **The system prompt is only sent with the first API request.**: Chỉ gửi system một lần là lỗi triển khai khả dĩ với API không trạng thái và đề chưa loại trừ được.
- **The model's attention on system prompt instructions naturally weakens as turns accumulate.**: Không có quy tắc phổ quát rằng model tự giảm chú ý system khi đến lượt bảy.

**Cần xem lại:** Khóa chưa xác định duy nhất: cần kiểm tra system có trong từng yêu cầu trước kết luận lịch sử assistant làm loãng.

**Tham khảo:**

- [Create a Message](https://platform.claude.com/docs/en/api/messages/create)
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**system prompt, establish initial behavior, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q257 · single choice · — not answered

Your infrastructure-as-code repository includes Terraform modules (/terraform/), Kubernetes manifests (/kubernetes/), and CI/CD pipeline scripts (/pipelines/). Each requires different conventions, but your single root CLAUDE.md has grown to 500+ lines. When developers work on Kubernetes files, Terraform-specific rules load into context unnecessarily, consuming tokens. What is the best approach to reorganize so only relevant guidance loads when editing specific file types?

- **A.** Keep the root CLAUDE.md and use @path/to/import syntax to modularly include tool-specific guidance files from separate documents.
- **B.** Restructure the root CLAUDE.md into clearly labeled sections with headers (e.g., "## Terraform Conventions"), improving organization and readability.
- ✅ **C.** Create files in .claude/rules/ with YAML frontmatter path-scoping (e.g., paths: ["terraform/*/"]), loading rules only when editing matching files.
- **D.** Split content into subdirectory CLAUDE.md files (/terraform/CLAUDE.md, /kubernetes/CLAUDE.md), so Claude loads directory-specific guidance.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Create files in .claude/rules/ with YAML frontmatter path-scoping (e.g., paths: ["terraform/**/*"]), loading rules only when editing matching files.

Đưa quy ước Terraform, Kubernetes, pipeline vào rules có frontmatter paths khớp. Hướng dẫn nạp khi làm tệp liên quan, tránh luật gốc không liên quan trong mọi việc.

#### Vì sao các phương án khác không phù hợp?

- **Restructure the root CLAUDE.md into clearly labeled sections with headers (e.g., "## Terraform Conventions"), improving organization and readability.**: Tiêu đề tổ chức tệp gốc dài nhưng không đổi nội dung được nạp vào ngữ cảnh.
- **Split content into subdirectory CLAUDE.md files (/terraform/CLAUDE.md, /kubernetes/CLAUDE.md), so Claude loads directory-specific guidance.**: CLAUDE.md lồng có thể dùng theo thư mục; path rules linh hoạt hơn cho mẫu tệp và phạm vi xuyên thư mục.
- **Keep the root CLAUDE.md and use @path/to/import syntax to modularly include tool-specific guidance files from separate documents.**: @imports ở gốc chia tệp lưu nhưng nội dung import vẫn vào ngữ cảnh gốc thay vì có điều kiện theo tệp.

**Tham khảo:**

- [How Claude remembers your project](https://code.claude.com/docs/en/memory)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**claude, YAML, Terraform Conventions[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q258 · single choice · — not answered

Your infrastructure-as-code repository includes Terraform modules (/terraform/), Kubernetes manifests (/kubernetes/), and CI/CD pipeline scripts (/pipelines/). 

Each requires different conventions, but your single root CLAUDE.md has grown to 500+ lines. 

When developers work on Kubernetes files, Terraform-specific rules load into context unnecessarily, consuming tokens. 

What is the best approach to reorganize so only relevant guidance loads when editing specific file types?

- **A.** Keep the root CLAUDE.md and use @path/to/import syntax to modularly include tool-specific guidance files from separate documents.
- **B.** Restructure the root CLAUDE.md into clearly labeled sections with headers (e.g., "## Terraform Conventions"), improving organization and readability.
- ✅ **C.** Create files in .claude/rules/ with YAML frontmatter path-scoping (e.g., paths: ["terraform/**/*"]), loading rules only when editing matching files.
- **D.** Split content into subdirectory CLAUDE.md files (/terraform/CLAUDE.md, /kubernetes/CLAUDE.md), so Claude loads directory-specific guidance.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Create files in .claude/rules/ with YAML frontmatter path-scoping (e.g., paths: ["terraform/**/*"]), loading rules only when editing matching files.

Rules có paths terraform/kubernetes/pipelines chỉ nạp khi file khớp, giảm tiêu thụ token các quy tắc không liên quan trong root 500 dòng.

#### Vì sao các phương án khác không phù hợp?

- **Restructure the root CLAUDE.md into clearly labeled sections with headers (e.g., "## Terraform Conventions"), improving organization and readability.**: Chia header vẫn nạp toàn bộ nội dung root.
- **Split content into subdirectory CLAUDE.md files (/terraform/CLAUDE.md, /kubernetes/CLAUDE.md), so Claude loads directory-specific guidance.**: CLAUDE.md con cũng khả thi theo thư mục nhưng paths phù hợp nhu cầu theo loại file.
- **Keep the root CLAUDE.md and use @path/to/import syntax to modularly include tool-specific guidance files from separate documents.**: Import từ root vẫn nạp mọi hướng dẫn được import.

**Tham khảo:**

- [Claude Code — Memory](https://code.claude.com/docs/en/memory)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**claude, YAML, Terraform Conventions[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q259 · single choice · — not answered

Your invoice extraction uses tool use with strict JSON schemas. JSON syntax errors never occur, but 12% of extractions fail semantic validation--for example, line Item amounts don't extracted total, or vendor IDs don't match valid formats. These failures currently route to manual review. What's the most effective approach to reduce manual review volume while m accuracy?

- **A.** Add stricter schema constraints with detailed field descriptions to prevent the model from generating invalid values initially.
- **B.** Retry the extraction up to 3 times when validation fallis, accepting the first result that passes validation.
- **C.** Implement post-processing logic that automatically corrects common amors, such as recalculating totais from line items when sums don't match.
- ✅ **D.** When validation falls, make a follow-up request with the document, extraction, and validation errors for model correction.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** When validation falls, make a follow-up request with the document, extraction, and validation errors for model correction.

Gửi lại tài liệu, kết quả trích lỗi và lỗi validation ngữ nghĩa chính xác trong yêu cầu sửa. Model có cơ sở sửa tổng tiền mâu thuẫn hoặc mã nhà cung cấp, thay vì lặp yêu cầu cũ.

#### Vì sao các phương án khác không phù hợp?

- **Retry the extraction up to 3 times when validation fallis, accepting the first result that passes validation.**: Retry không đổi có thể lặp cách hiểu sai có hệ thống mà không biết ràng buộc nào thất bại.
- **Implement post-processing logic that automatically corrects common amors, such as recalculating totais from line items when sums don't match.**: Tự tính lại giá trị có thể ghi đè điều nguồn thực sự nói và che bằng chứng mâu thuẫn.
- **Add stricter schema constraints with detailed field descriptions to prevent the model from generating invalid values initially.**: Ràng buộc cấu trúc chặt hơn tự nó không bảo đảm cộng tiền đúng hay mã khớp hồ sơ ngoài.

**Cần xem lại:** Đề và vài lựa chọn có chữ nguồn bị hỏng; nhận ra retry có phản hồi nhưng câu chữ cần duyệt.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**When validation falls, extraction, Implement post-processing logic, stricter schema constraints[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q260 · single choice · — not answered

Your MCP server implements a check_availability tool that queries an external calendar API. During testing, you encounter three error conditions: (1) the tool is called with a malformed request, missing the required user_email parameter (2) the calendar API returns a 404 because the specified user doesn't exist in the calendar system (3) the calendar API returns a 503 because the service is temporarily unavailable. How should each error be reported according to MCP's error handling design?

- **A.** Report errors 1 and 2 as JSON-RPC protocol errors, report error 3 as a tool result with isError: true
- **B.** Report all three as tool results with isError: true
- **C.** Report all three as JSON-RPC protocol errors.
- ✅ **D.** Report error 1 as a JSON-RPC protocol error, report errors 2 and 3 as tool results with isError: true

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Report error 1 as a JSON-RPC protocol error, report errors 2 and 3 as tool results with isError: true

Nguồn phân biệt yêu cầu giao thức sai với lỗi khi chạy công cụ lịch: người dùng không tồn tại và dịch vụ gián đoạn được trả trong kết quả công cụ có báo lỗi. Tuy nhiên thiếu tham số công cụ có thể là lỗi validation của tool trong MCP hiện hành, nên phân loại đầu phụ thuộc phiên bản.

#### Vì sao các phương án khác không phù hợp?

- **Report all three as tool results with isError: true**: Trả cả ba trong kết quả công cụ có thể đúng với validation tham số ở vài SDK, nhưng không đúng cho yêu cầu JSON-RPC thực sự sai cấu trúc.
- **Report errors 1 and 2 as JSON-RPC protocol errors, report error 3 as a tool result with isError: true**: Người dùng lịch không tồn tại là kết quả tra cứu ứng dụng, không tự động là lỗi giao thức JSON-RPC.
- **Report all three as JSON-RPC protocol errors.**: Lỗi lịch 404 và 503 cần là phản hồi thực thi để xử lý, không phải đều chuyển thành lỗi giao thức.

**Cần xem lại:** Thiếu tham số công cụ bắt buộc không luôn là lỗi giao thức theo MCP/SDK hiện hành. Giữ khóa nhưng cần rà soát giả định phiên bản.

**Tham khảo:**

- [MCP tools specification: error handling](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/draft/server/tools.mdx)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**JSON-RPC, true, MCP[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q261 · single choice · — not answered

Your MCP server implements a check_availability tool that queries an external calendar API. 

During testing, you encounter three error conditions: 

(1) the tool is called with a malformed request, missing the required user_email parameter 

(2) the calendar API returns a 404 because the specified user doesn't exist in the calendar system 

(3) the calendar API returns a 503 because the service is temporarily unavailable. 

How should each error be reported according to MCP's error handling design?

- **A.** Report all three as tool results with isError: true
- **B.** Report all three as JSON-RPC protocol errors.
- ✅ **C.** Report error 1 as a JSON-RPC protocol error, report errors 2 and 3 as tool results with isError: true
- **D.** Report errors 1 and 2 as JSON-RPC protocol errors, report error 3 as a tool result with isError: true

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Report error 1 as a JSON-RPC protocol error, report errors 2 and 3 as tool results with isError: true

Thiếu user_email bắt buộc vi phạm lược đồ đầu vào công cụ và được báo lỗi đối số JSON-RPC theo thiết kế MCP đã nêu. Lỗi lịch 404 và 503 xảy ra trong thực thi công cụ vốn gọi được, nên trả kết quả giải thích với isError: true; khả năng khôi phục khác nhau nhưng kênh báo lỗi giống nhau.

#### Vì sao các phương án khác không phù hợp?

- **Report all three as tool results with isError: true**: Báo mọi lỗi như kết quả thực thi làm mất phân biệt ở mức giao thức đối với đối số bắt buộc bị thiếu.
- **Report errors 1 and 2 as JSON-RPC protocol errors, report error 3 as a tool result with isError: true**: Phản hồi không có người dùng từ lịch ngoài là lỗi API/nghiệp vụ khi thực thi, không tự thành yêu cầu JSON-RPC sai chỉ vì mã HTTP 404.
- **Report all three as JSON-RPC protocol errors.**: Trả lỗi giao thức cho cả hai lỗi API ngoài không biểu diễn chúng dưới dạng kết quả thực thi công cụ cho mô hình như đặc tả.

**Tham khảo:**

- [MCP tools specification](%5C%22https%3A//modelcontextprotocol.io/specification/2025-03-26/server/tools%5C%22)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**JSON-RPC, true, MCP, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q262 · single choice · — not answered

Your MCP server includes archive_file(file_id) and delete_file(file_id) tools. Production logs show the agent calls delete_file when users ask to "remove old backups," policy requires archiving backup files. Both tools currently have minimal descriptions: "Archives a file" and "Deletes a file." Which change most directly improves tool selection?

- **A.** Add few-shot examples to the system prompt demonstrating that requests involving "backup" or "old" should use archive_file.
- ✅ **B.** Expand tool descriptions to clarify use cases, adding guidance like "Do not use for backup files" to delete_file.
- **C.** Implement server-side validation that rejects delete_file calls for files tagged as backups, returning an error message suggesting archive_file.
- **D.** Add a confirmation step that requires users to type "CONFIRM DELETE" before delete_file executes.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Expand tool descriptions to clarify use cases, adding guidance like "Do not use for backup files" to delete_file.

Mô tả lúc dùng lưu trữ và ghi rõ không xóa tệp backup. Việc chọn công cụ phụ thuộc khác biệt model nhìn thấy; mô tả ngắn hiện tại chưa thể hiện chính sách backup.

#### Vì sao các phương án khác không phù hợp?

- **Add a confirmation step that requires users to type "CONFIRM DELETE" before delete_file executes.**: Xác nhận bằng chữ vẫn có thể xác nhận sai thao tác; không dạy khác biệt lưu trữ và xóa.
- **Implement server-side validation that rejects delete_file calls for files tagged as backups, returning an error message suggesting archive_file.**: Từ chối xóa backup bảo vệ chính sách nhưng xảy ra sau chọn, không trực tiếp cải thiện chọn công cụ.
- **Add few-shot examples to the system prompt demonstrating that requests involving "backup" or "old" should use archive_file.**: Ví dụ trong system prompt có thể giúp nhưng hợp đồng sử dụng công cụ là nơi trực tiếp nhất để nêu khác biệt.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Expand tool descriptions, CONFIRM DELETE, archive_file[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q263 · single choice · — not answered

Your monorepo contains shared coding standards in /docs/standards/security-rules.md (for services handling user data), testing-patterns.md (for all packages), and api-conventions.md (for API-facing services). Your 15 packages are organized by feature domain (/packages/auth/, /packages/billing/, /packages/notifications/, etc.) without naming conventions indicating which handle user data or expose APIs. Package maintainers are expected to configure their own local development settings, as they understand their package's domain requirements. Currently, all package CLAUDE.md files duplicate all three standards, applying irrelevant guidance. What's the most effective approach?

- **A.** Create a shared-standards.nd that uses @imports to combine all three standards, then have each package's CLAUDE.md import that combined file.
- **B.** Create claude/rules/ files for each standard with YAML frontmatter paths listing every package directory where that standard should apply.
- ✅ **C.** Use @imports in each package's CLAUDE.md to reference only the specific standard files relevant to that package, based on the maintainer's domain knowledge.
- **D.** Put all standards in the root CLAUDE.md with override instructions like "ignore security-rules.md when working in packages that don't handle user data."

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Use @imports in each package's CLAUDE.md to reference only the specific standard files relevant to that package, based on the maintainer's domain knowledge.

Cho mỗi package import đúng chuẩn chung mà maintainer biết là áp dụng. Import giữ một tài liệu gốc, còn lựa chọn cấp package xử lý liên quan nghiệp vụ không thể suy từ tên.

#### Vì sao các phương án khác không phù hợp?

- **Create claude/rules/ files for each standard with YAML frontmatter paths listing every package directory where that standard should apply.**: Danh sách đường dẫn package toàn cục tập trung tri thức nghiệp vụ vốn đề giao maintainer từng package.
- **Create a shared-standards.nd that uses @imports to combine all three standards, then have each package's CLAUDE.md import that combined file.**: Import tệp gộp mọi chuẩn vẫn áp chuẩn không liên quan cho từng package.
- **Put all standards in the root CLAUDE.md with override instructions like "ignore security-rules.md when working in packages that don't handle user data."**: Nạp mọi chuẩn ở gốc tốn ngữ cảnh và bắt model tự quyết ngoại lệ từ văn xuôi.

**Tham khảo:**

- [How Claude remembers your project](https://code.claude.com/docs/en/memory)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**CLAUDE, YAML[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q264 · single choice · — not answered

Your multi-agent research pipeline crashed after processing 12 of 28 documents. The web search agent had identified relevant sources, the document analyzer had partially completed extraction, and the synthesizer had begun pattern identification. You need to resume processing without repeating work or losing fidelity of prior findings. What state management approach best balances information fidelity with context efficiency when restoring agent state?

- **A.** Index all agent outputs in a shared vector store. When resuming, each agent queries the store using semantic search to retrieve relevant prior findings.
- **B.** Persist the coordinator's conversation log containing all task delegations and responses, providing this to agents when resuming.
- ✅ **C.** Have each agent persist a structured export to a known location. On resume, the coordinator loads the manifest and injects relevant state into agent prompts.
- **D.** Have each agent maintain its own persistent state file and reload it independently at the start of each session.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Have each agent persist a structured export to a known location. On resume, the coordinator loads the manifest and injects relevant state into agent prompts.

“Resume without repeating work” cần trạng thái chính xác, không chỉ truy hồi gần đúng. Export có cấu trúc ghi kết quả và tiến độ; manifest cho coordinator biết agent dừng ở đâu và chỉ nạp phần cần thiết khi khởi động lại.

#### Vì sao các phương án khác không phù hợp?

- **Index all agent outputs in a shared vector store. When resuming, each agent queries the store using semantic search to retrieve relevant prior findings.**: Semantic search có thể bỏ sót tiến độ hoặc bằng chứng không tương đồng với truy vấn.
- **Have each agent maintain its own persistent state file and reload it independently at the start of each session.**: Mỗi agent tự tải file thiếu cái nhìn thống nhất để điều phối khôi phục.
- **Persist the coordinator's conversation log containing all task delegations and responses, providing this to agents when resuming.**: Nhật ký đầy đủ tốn ngữ cảnh và không tách rõ checkpoint từng agent.

**Tham khảo:**

- [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions)
- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**injects relevant state, repeating work, retrieve relevant prior, persistent state file, conversation log containing[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q265 · single choice · — not answered

Your music discovery assistant should consistently maintain an enthusiastic tone, explain its reasoning for each recommendation, and ask clarifying questions to better understand user preferences. You want this behavior to persist reliably across all user interactions. Where should you define these behavioral guidelines?

- ✅ **A.** In the system prompt
- **B.** In environmental variables that your application passes to the API client
- **C.** In the first assistant message, instructing Claude to follow these guidelines going forward
- **D.** Prepended to each user message before sending to the API

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** In the system prompt

Đặt hành vi ổn định trong system prompt và gửi cùng từng yêu cầu. Giọng điệu, cách giải thích và chính sách hỏi rõ là hướng dẫn cấp ứng dụng, không phải dữ liệu user tình cờ.

#### Vì sao các phương án khác không phù hợp?

- **In the first assistant message, instructing Claude to follow these guidelines going forward**: Tin mở đầu của assistant là nội dung hội thoại, không phải kênh hướng dẫn ứng dụng có thẩm quyền.
- **Prepended to each user message before sending to the API**: Thêm đầu mỗi tin user trộn chính sách ứng dụng với nội dung người dùng và lặp không cần thiết.
- **In environmental variables that your application passes to the API client**: Biến môi trường chỉ tác động hành vi khi mã ứng dụng chuyển chúng thành hướng dẫn trong yêu cầu.

**Tham khảo:**

- [Create a Message](https://platform.claude.com/docs/en/api/messages/create)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**system prompt, guidelines, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q266 · single choice · — not answered

Your order management system requires tools for three distinct operations: issuing refunds (requires amount and reason), canceling orders (requires reason), and res (requires shipping address). Each operation shares an order id parameter but has different additional requirements. You notice during testing that with your current frequently omits required parameters or includes irrelevant ones. What design change will most effectively improve parameter accuracy?

- **A.** Keep one unified tool with all parameters marked optional, but add few-shot examples in the system prompt showing correct parameter combinations for each operation.
- **B.** Keep one unified tool but add JSON Schema if-then-else conditionals to enforce that parameters like amount are required only when the operation type is "refund".
- **C.** Keep one unified tool with a nested operation object parameter whose internal structure varies by operation type, documented in the tool description.
- ✅ **D.** Split into three separate tools (each defining only the parameters required for that specific operation.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Split into three separate tools (each defining only the parameters required for that specific operation.

Tách hoàn tiền, hủy và gửi lại thành các công cụ có tham số bắt buộc riêng. Mỗi schema biểu đạt hợp đồng của một thao tác, giảm tham số thừa hoặc thiếu. Schema có điều kiện cũng có thể dùng nếu được hỗ trợ.

#### Vì sao các phương án khác không phù hợp?

- **Keep one unified tool with all parameters marked optional, but add few-shot examples in the system prompt showing correct parameter combinations for each operation.**: Cho mọi trường tùy chọn làm mất kiểm tra đầu vào thiết yếu; ví dụ không khôi phục được bảo đảm đó.
- **Keep one unified tool but add JSON Schema if-then-else conditionals to enforce that parameters like amount are required only when the operation type is "refund".**: JSON Schema có điều kiện có thể ràng buộc quan hệ nhưng mức hỗ trợ khác nhau và giao diện gộp vẫn khó chọn đúng hơn.
- **Keep one unified tool with a nested operation object parameter whose internal structure varies by operation type, documented in the tool description.**: Đối tượng lồng thay đổi chỉ mô tả bằng văn xuôi khiến schema bắt buộc thực tế vẫn mơ hồ.

**Cần xem lại:** Đề và lựa chọn được khóa có phần bị cắt; nhận ra khái niệm schema riêng từng thao tác nhưng cần khôi phục nguồn trước khi xuất bản.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**parameters, operation object parameter[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q267 · single choice · — not answered

Your pipeline includes a release-notes generation step that classifies and summarizes approximately 200 commits at the end of each weekly release cycle. Each commit is currently sent as a separate Messages API call using a Sonnet-tier Claude model. The release notes are not needed until the following morning, so results have approximately 12 hours of acceptable latency. Your team needs to reduce per-token API cost for this step while keeping the same model and prompts, with no change to the model tier or output quality. Which approach satisfies all these constraints?

- **A.** Concatenate all 200 commit messages into a single Messages API request and have the model return all summaries in one response, because fewer requests always reduce total token cost.
- **B.** Issue the 200 Messages API requests in parallel using concurrent connections, because concurrency lowers the per-token price charged by the API.
- **C.** Switch the summarization calls from the Sonnet-tier model to a Haiku-tier model to take advantage of Haiku’s lower per-token rates.
- ✅ **D.** Submit the 200 requests to the Message Batches API with unique custom_id values and retrieve the results after the batch finishes, which applies a 50% discount to all input and output tokens.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Submit the 200 requests to the Message Batches API with unique custom_id values and retrieve the results after the batch finishes, which applies a 50% discount to all input and output tokens.

Batch giữ nguyên model và từng request nên có thể giảm đơn giá mà không đổi chất lượng prompt. Tuy nhiên khóa nguồn nói thỏa mọi ràng buộc trong 12 giờ là quá mạnh: batch có thể mất tới 24 giờ hoặc hết hạn, nên chỉ phù hợp khi deadline cho phép hoặc có fallback.

#### Vì sao các phương án khác không phù hợp?

- **Concatenate all 200 commit messages into a single Messages API request and have the model return all summaries in one response, because fewer requests always reduce total token cost.**: Ít request không đồng nghĩa luôn ít token; ghép đầu ra còn có thể vượt giới hạn.
- **Issue the 200 Messages API requests in parallel using concurrent connections, because concurrency lowers the per-token price charged by the API.**: Chạy song song giảm thời gian chờ chứ không tự giảm đơn giá token.
- **Switch the summarization calls from the Sonnet-tier model to a Haiku-tier model to take advantage of Haiku’s lower per-token rates.**: Đổi sang Haiku vi phạm yêu cầu giữ nguyên model.

**Cần xem lại:** Giữ khóa nguồn, nhưng lựa chọn batch không bảo đảm thời hạn cứng 12 giờ theo tài liệu hiện hành.

**Tham khảo:**

- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Message Batches API, Messages API, API, lower per-token rates[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q268 · single choice · — not answered

Your pipeline uses a tool called extract_metadata with a JSON schema for paper details. You've also defined lookup_citations and verify_doi tools for enrichment. During testing, you notice that when users include requests like "extract the metadata and tell me how cited it is," Claude sometimes calls lookup_citations first, which fails because it needs the DOI that extract_metadata would provide. What's the most effective way to ensure structured metadata extraction happens first?

- ✅ **A.** Set tool choice to ("type": "tool", "name": "extract_metadata") and process the enrichment requests in subsequent turns after receiving the extracted metadata.
- **B.** Set tool choice to ("type": "tool", "name": "extract_metadata") for every API call in the pipeline, ensuring Claude always extracts metadata before any enrichment can occur.
- **C.** Set tool choice to "auto" and reorder the tool definitions so extract_metadata appears first in the tools array, since Claude prioritizes earlier-listed tools.
- **D.** Set tool choice to "any" so Claude must use a tool, combined with system prompt instructions prioritizing extract_metadata.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Set tool choice to ("type": "tool", "name": "extract_metadata") and process the enrichment requests in subsequent turns after receiving the extracted metadata.

Chỉ ép extract_metadata ở lượt trích xuất tiên quyết, rồi cho làm giàu khi DOI đã có. Tool choice tạo thứ tự tại API thay vì dựa vị trí danh sách.

#### Vì sao các phương án khác không phù hợp?

- **Set tool choice to "any" so Claude must use a tool, combined with system prompt instructions prioritizing extract_metadata.**: Buộc một công cụ bất kỳ không bảo đảm công cụ nào chạy trước; ưu tiên bằng prompt vẫn xác suất.
- **Set tool choice to ("type": "tool", "name": "extract_metadata") for every API call in the pipeline, ensuring Claude always extracts metadata before any enrichment can occur.**: Ép trích xuất ở mọi lượt chặn các bước tra trích dẫn hoặc xác minh DOI sau đó.
- **Set tool choice to "auto" and reorder the tool definitions so extract_metadata appears first in the tools array, since Claude prioritizes earlier-listed tools.**: Chế độ auto và thứ tự mảng không tạo phụ thuộc bắt buộc vào bước trích xuất.

**Cần xem lại:** API hiện hành hỗ trợ ép tool tùy model/cấu hình; cần kiểm tra model đã chọn có hỗ trợ.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**subsequent turns after, DOI, API, instructions prioritizing extract_metadata, Claude prioritizes earlier-listed[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q269 · single choice · — not answered

Your portfolio value tool returns the total value of a user's investment portfolio. You're deciding between returning a structured JSON object with explicit fields versus returning information as a formatted text string. What is the primary advantage of using structured output with defined fields?

- ✅ **A.** The agent can reliably extract specific values without parsing free form text, reducing errors in subsequent operations.
- **B.** Structured JSON is processed deterministically by the model, significantly improving accuracy when extracting values.
- **C.** Structured JSON consumes significantly fewer tokens than natural language, substantially reducing API costs.
- **D.** JSON schemas automatically validate that the underlying API returned correct data before the agent processes it.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The agent can reliably extract specific values without parsing free form text, reducing errors in subsequent operations.

Trường JSON rõ ràng giúp lấy giá trị danh mục theo tên để tính toán và gọi công cụ tiếp. Điều này giảm việc tách văn bản dễ lỗi, không chứng minh định giá nguồn là đúng.

#### Vì sao các phương án khác không phù hợp?

- **Structured JSON consumes significantly fewer tokens than natural language, substantially reducing API costs.**: JSON không được bảo đảm ít token hơn; tên trường và cú pháp có thể tăng dung lượng.
- **Structured JSON is processed deterministically by the model, significantly improving accuracy when extracting values.**: Model ngôn ngữ không tự thành bộ kiểm tra dữ liệu xác định chỉ vì đầu vào là JSON.
- **JSON schemas automatically validate that the underlying API returned correct data before the agent processes it.**: Schema kiểm tra cấu trúc và ràng buộc, không xác minh con số danh mục từ API ngoài là sự thật.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**reliably extract specific, JSON, Structured JSON, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q270 · single choice · — not answered

Your portfolio value tool returns the total value of a user's investment portfolio. 

You're deciding between returning a structured JSON object with explicit fields versus returning information as a formatted text string. 

What is the primary advantage of using structured output with defined fields?

- ✅ **A.** The agent can reliably extract specific values without parsing free form text, reducing errors in subsequent operations.
- **B.** Structured JSON consumes significantly fewer tokens than natural language, substantially reducing API costs.
- **C.** Structured JSON is processed deterministically by the model, significantly improving accuracy when extracting values.
- **D.** JSON schemas automatically validate that the underlying API returned correct data before the agent processes it.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The agent can reliably extract specific values without parsing free form text, reducing errors in subsequent operations.

Trường JSON rõ như value/currency/as_of cho bước sau lấy đúng giá trị không parse chuỗi văn xuôi, giảm sai sót tích hợp.

#### Vì sao các phương án khác không phù hợp?

- **Structured JSON consumes significantly fewer tokens than natural language, substantially reducing API costs.**: JSON không luôn ít token hơn văn xuôi.
- **Structured JSON is processed deterministically by the model, significantly improving accuracy when extracting values.**: Model không xử lý JSON hoàn toàn xác định.
- **JSON schemas automatically validate that the underlying API returned correct data before the agent processes it.**: Schema kiểm tra hình dạng, không chứng minh API trả giá trị đúng.

**Tham khảo:**

- [Claude — Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**reliably extract specific, JSON, Structured JSON, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q271 · single choice · — not answered

Your post_content tool requires user confirmation before publishing. The current workflow displays "Ready to post to social media. Confirm?" and analytics show users approve 98% of requests within 2 seconds. Post-mortems reveal incidents where posts went to wrong accounts, were scheduled for wrong times, or contained errors - all confirmed by users without catching the mistakes. How should you redesign the confirmation workflow?

- **A.** Add a mandatory waiting period before the confirm option becomes available
- **B.** Require users to type a confirmation phrase instead of clicking a button
- ✅ **C.** Include the complete post text, target account, scheduled time, and platform in the confirmation request
- **D.** Auto-approve routine posts and only require explicit confirmation for unusual patterns like posting to new accounts or large audiences

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Include the complete post text, target account, scheduled time, and platform in the confirmation request

Người dùng đang xác nhận khi chưa nhìn thấy thông tin gây lỗi. Hiển thị nguyên văn bài, tài khoản, giờ và nền tảng biến confirm thành quyết định có dữ kiện để phát hiện nhầm đích hoặc nhầm lịch trước khi publish.

#### Vì sao các phương án khác không phù hợp?

- **Auto-approve routine posts and only require explicit confirmation for unusual patterns like posting to new accounts or large audiences**: Auto-approve bớt kiểm tra ở chính thao tác đã gây lỗi.
- **Require users to type a confirmation phrase instead of clicking a button**: Gõ câu xác nhận tăng ma sát nhưng không cung cấp dữ kiện còn thiếu.
- **Add a mandatory waiting period before the confirm option becomes available**: Chờ bắt buộc không tự làm lộ tài khoản hoặc nội dung sai.

**Tham khảo:**

- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**confirmation, mandatory waiting period[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q272 · single choice · — not answered

Your process_refund tool returns two types of errors: technical errors ("503 Service Unavailable", "Connection timeout") that are transient (5% of calls), and business errors ("Order exceeds 30-day return window", "Item already refunded") that are permanent (12% of calls). 

Monitoring shows the agent wastes 3-4 turns retrying business errors that can never succeed. 

Currently, both error types return only a plain text message to Claude. 

What's the most effective way to reduce wasted retries while improving customer-facing response quality?

- ✅ **A.** Return structured error responses with retryable: false for business errors and a customer-friendly explanation for Claude to use.
- **B.** Add a check_refund_eligibility tool that must be called before process_refund to prevent business rule violations.
- **C.** Implement automatic retry logic at the tool level for technical errors only, passing business errors to Claude without retries.
- **D.** Add few-shot examples showing how to distinguish retryable from non-retryable errors by parsing error message text.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return structured error responses with retryable: false for business errors and a customer-friendly explanation for Claude to use.

Backend trả retryable false cho hết hạn/already refunded và giải thích phù hợp giúp model ngừng retry vô ích mà vẫn trả lời khách rõ ràng.

#### Vì sao các phương án khác không phù hợp?

- **Add few-shot examples showing how to distinguish retryable from non-retryable errors by parsing error message text.**: Parse thông báo bằng few-shot vẫn phụ thuộc câu chữ lỗi.
- **Add a check_refund_eligibility tool that must be called before process_refund to prevent business rule violations.**: Tool eligibility trước không loại mọi lỗi đồng thời hoặc order đã đổi.
- **Implement automatic retry logic at the tool level for technical errors only, passing business errors to Claude without retries.**: Retry kỹ thuật tốt nhưng lỗi nghiệp vụ vẫn thiếu cấu trúc cho lời giải thích.

**Tham khảo:**

- [MCP specification — Tools](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Return structured error responses, few-shot examples showing, check_refund_eligibility tool, technical errors[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q273 · single choice · — not answered

Your product search tool queries an external catalog API and returns matching items. In production, you observe the agent frequently retries searches immediately after receiving zero results, treating "no matches found" as a failure requiring retry. The external API returns HTTP 200 with an empty results array - a valid response. How should you restructure the tool's result to help the agent correctly interpret empty result sets?

- **A.** Return a natural language string describing the outcome, allowing the agent to interpret the result contextually based on the message content.
- **B.** Add a suggestions field containing alternative search strategies when results are empty, helping guide the agent toward more productive follow-up queries.
- ✅ **C.** Return a structured result with a success boolean and results array, reserving isError: true for actual execution failures only.
- **D.** Return a result object with isError: true and a message explaining no products matched.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return a structured result with a success boolean and results array, reserving isError: true for actual execution failures only.

HTTP 200 với results rỗng là truy vấn đã chạy và không thấy sản phẩm. success cùng results:[] thể hiện thành công rỗng, còn cờ isError dành cho lỗi thực thi giúp agent không retry như thể hệ thống chưa trả lời.

#### Vì sao các phương án khác không phù hợp?

- **Add a suggestions field containing alternative search strategies when results are empty, helping guide the agent toward more productive follow-up queries.**: Gợi ý tìm khác hữu ích nhưng chưa sửa tín hiệu thành công hay thất bại.
- **Return a natural language string describing the outcome, allowing the agent to interpret the result contextually based on the message content.**: Chuỗi tự nhiên ít tường minh hơn hợp đồng kết quả có cấu trúc.
- **Return a result object with isError: true and a message explaining no products matched.**: Đánh isError cho không có kết quả lặp lại đúng lỗi phân loại đang xảy ra.

**Tham khảo:**

- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**actual execution failures, HTTP 200, containing alternative search, language string describing, explaining no products[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q274 · single choice · — not answered

Your publish article tool calls an external CMS API that occasionally returns transient errors (network timeouts, 503s) and non-transient errors (403 permission denied, 422 validation failure). Currently, every error is returned directly to the agent, which leads to the agent retrying non-transient errors and wasting turns on failures that will never succeed. How should you partition error-handling responsibility between the tool implementation and the agent?

- **A.** Surface all errors to the agent immediately with detailed context, and let the agent decide which errors to retry and how many times-keeping the tool implementation stateless and simple.
- **B.** Implement a universal error handler that catches all exceptions and returns a generic "tool unavailable-try again later" message, shielding the agent from error complexity.
- **C.** Handle all errors inside the tool: Implement retries with exponential backoff for every error type, and only surface a failure to the agent after a fixed number of retry attempts have been exhausted.
- ✅ **D.** Handle transient errors (timeouts, 503s) with automatic retries inside the tool implementation, and surface non-transient errors (permission denied, validation fallures) to the agent with descriptive messages so it can take corrective action.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Handle transient errors (timeouts, 503s) with automatic retries inside the tool implementation, and surface non-transient errors (permission denied, validation fallures) to the agent with descriptive messages so it can take corrective action.

Công cụ tự retry có giới hạn với lỗi truyền tải tạm thời; lỗi quyền hoặc validation lâu dài cần trả chi tiết để agent sửa đầu vào hay xin quyền. Nhờ đó tránh lặp vô ích mà vẫn giữ quyết định cần thay đổi.

#### Vì sao các phương án khác không phù hợp?

- **Handle all errors inside the tool: Implement retries with exponential backoff for every error type, and only surface a failure to the agent after a fixed number of retry attempts have been exhausted.**: Retry mọi lỗi không sửa được cấm truy cập hoặc dữ liệu sai nếu điều kiện không thay đổi.
- **Surface all errors to the agent immediately with detailed context, and let the agent decide which errors to retry and how many times-keeping the tool implementation stateless and simple.**: Đưa mọi lỗi tạm lên agent tốn lượt model cho khôi phục thông thường mà mã xác định làm được.
- **Implement a universal error handler that catches all exceptions and returns a generic "tool unavailable-try again later" message, shielding the agent from error complexity.**: Thông báo không khả dụng chung chung xóa thông tin nên chờ, sửa đầu vào hay xin quyền.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**surface non-transient errors, exponential backoff, tool implementation stateless, unavailable-try again later[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q275 · single choice · — not answered

Your remove_team_member tool uses a dry_run: boolean parameter for previewing impacts before execution. Production monitoring shows the agent bypasses the preview step in 15% of calls by calling with dry_run=false directly. You need to ensure every removal is preceded by a preview that the user explicitly confirms. What is the most reliable approach?

- ✅ **A.** Replace with two tools: preview_remove_member returns impact details and a single-use confirmation token; execute_remove_member requires that token, binding execution to the specific previewed action.
- **B.** Annotate the tool as requiring confirmation and configure the orchestration layer to prompt the user for approval before forwarding any calls to annotated tools.
- **C.** Add detailed instructions and few-shot examples to the tool description requiring the agent to always call with dry_run=true first and wait for user confirmation before calling with dry_run=false.
- **D.** Add server-side validation that permits dry_run=false only when a dry_run=true call with identical parameters occurred within the past 60 seconds.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Replace with two tools: preview_remove_member returns impact details and a single-use confirmation token; execute_remove_member requires that token, binding execution to the specific previewed action.

Tách xem trước khỏi thực thi, ràng buộc thực thi bằng token một lần cho đúng hành động đã xem. Cách này ngăn đổi tham số và bỏ qua preview, nhưng vẫn phải ghi nhận và bắt buộc người dùng xác nhận trước khi chấp nhận token.

#### Vì sao các phương án khác không phù hợp?

- **Add server-side validation that permits dry_run=false only when a dry_run=true call with identical parameters occurred within the past 60 seconds.**: Dry-run gần đây chỉ chứng minh đã xem trước, không chứng minh người dùng đồng ý.
- **Annotate the tool as requiring confirmation and configure the orchestration layer to prompt the user for approval before forwarding any calls to annotated tools.**: Cổng duyệt bắt buộc ở orchestration có thể hợp lệ nhưng annotation đơn thuần không ràng buộc đúng tham số đã xem trước.
- **Add detailed instructions and few-shot examples to the tool description requiring the agent to always call with dry_run=true first and wait for user confirmation before calling with dry_run=false.**: Hướng dẫn và ví dụ ảnh hưởng hành vi nhưng không bảo đảm thực thi không bỏ qua xem trước hay xác nhận.

**Cần xem lại:** Token preview một mình không chứng minh người dùng xác nhận. Thiết kế được chọn cần kiểm tra trạng thái duyệt rõ ràng; cổng duyệt orchestration bắt buộc cũng là phương án hợp lý.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**execution, identical parameters occurred, approval before forwarding, confirmation before calling[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q276 · single choice · — not answered

Your research assistant helps users analyze academic papers over extended conversations. User testing reveals a recurring issue: after conversations exceed 60K tokens, users ask follow-up questions requiring precise numerical details from papers discussed earlier—sample sizes, exact p-values, specific inclusion criteria. Your current approach summarizes paper discussions after 8 turns to stay within context limits. Users report that responses to these precision-dependent questions are often hedged or inaccurate. What's the most effective architectural change?

- **A.** Use a separate Claude call with explicit instructions to generate higher-fidelity summaries that preserve all numerical details and statistical values.
- ✅ **B.** Maintain a structured database of key facts extracted from each paper (sample sizes, statistics, methods) and retrieve relevant entries into context when precision-dependent questions are detected.
- **C.** Implement retrieval that re-injects relevant paper sections when the user's question suggests they need specific numerical details.
- **D.** Keep source text from methodology and results sections in context permanently, while summarizing only the conversational discussion and interpretation portions.

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Maintain a structured database of key facts extracted from each paper (sample sizes, statistics, methods) and retrieve relevant entries into context when precision-dependent questions are detected.

Lưu dữ kiện chính xác cùng danh tính bài và xuất xứ trong hồ sơ cấu trúc rồi truy xuất khi hỏi cần độ chính xác. Cỡ mẫu, p-value cụ thể ít bị mất do tóm tắt văn xuôi.

#### Vì sao các phương án khác không phù hợp?

- **Implement retrieval that re-injects relevant paper sections when the user's question suggests they need specific numerical details.**: Lấy đoạn gốc là bổ sung hợp lệ nhưng phải phân tích lặp, dữ kiện số hay hỏi không định địa chỉ trực tiếp bằng hồ sơ.
- **Keep source text from methodology and results sections in context permanently, while summarizing only the conversational discussion and interpretation portions.**: Giữ mãi mọi phần phương pháp/kết quả làm ngữ cảnh tăng lại khi bàn thêm bài.
- **Use a separate Claude call with explicit instructions to generate higher-fidelity summaries that preserve all numerical details and statistical values.**: Tóm tắt trung thực hơn vẫn mất mát và không bảo đảm giữ mọi số liệu có thể được hỏi sau.

**Tham khảo:**

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**retrieve relevant entries into, precision-dependent questions, specific numerical details, conversational discussion, generate higher-fidelity summaries[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q277 · single choice · — not answered

Your resource allocation tool returns a simple acknowledgment message after provisioning is requested. Users frequently approve allocations and immediately ask "how much did that cost?" or "which project was that?" - indicating they confirmed without understanding the request. What tool design change would most effectively address this?

- **A.** Implement a 60-second hold before execution completes, allowing users time to review pending allocations and cancel if needed
- **B.** Add a user_acknowledged: boolean parameter that must be set true, with instructions for the agent to only set it after the user explicitly confirms they reviewed the details
- ✅ **C.** Return structured data including cost estimate, target project, resource specifications, and impact summary in the tool response
- **D.** Add a detail_level parameter with options "minimal" or "comprehensive" that controls how much context the agent presents in confirmations

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return structured data including cost estimate, target project, resource specifications, and impact summary in the tool response

Trả ước tính chi phí, dự án, cấu hình và tác động dưới dạng preview cấu trúc mà giao diện hiển thị trước cấp tài nguyên. Người dùng cần biết hệ quả, không chỉ một cờ xác nhận.

#### Vì sao các phương án khác không phù hợp?

- **Add a user_acknowledged: boolean parameter that must be set true, with instructions for the agent to only set it after the user explicitly confirms they reviewed the details**: Cờ xác nhận do model điền không chứng minh người dùng thật sự thấy chi tiết có nghĩa.
- **Implement a 60-second hold before execution completes, allowing users time to review pending allocations and cancel if needed**: Chờ cố định sáu mươi giây tăng thời gian mà không bảo đảm đã giải thích tiền hay dự án đích.
- **Add a detail_level parameter with options "minimal" or "comprehensive" that controls how much context the agent presents in confirmations**: Tùy chọn mức chi tiết vẫn cho phép xác nhận tối giản bỏ hệ quả cần biết.

**Cần xem lại:** Chi tiết chỉ trả sau cấp tài nguyên không đảo được không tạo xác nhận hiểu rõ trước đó. Thiết kế được chọn cần preview thật trước thực thi.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**structured data including, user explicitly confirms, allocations, detail_level parameter[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q278 · single choice · — not answered

Your scheduling agent uses get_available_slots(date, provider_id) to retrieve open appointment times, then book_appointment(provider_id, slot_time, patient_id) to reserve a slot. tickets show that 15% of booking attempts fall with "slot no longer available" because another user booked the slot between the availability check and the booking call. How should you r these tools?

- **A.** Add a hold_slot(provider_id, slot_time) tool that creates a 60 second temporary reservation, requiring the agent to call it between checking availability and booking.
- **B.** Modify book_appointment to return detailed failure information including currently available alternative slots when the requested slot is unavailable, enabling the agent to retry with a di time.
- **C.** Keep both tools but add retry logic to the agent's system prompt, instructing it to call get_available_slots again and select a different time if booking fails.
- ✅ **D.** Combine both tools into a single find_and_book_appointment that atomically checks availability and books, returning either the confirmed booking or available alternatives.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Combine both tools into a single find_and_book_appointment that atomically checks availability and books, returning either the confirmed booking or available alternatives.

Thao tác tìm-và-đặt nguyên tử xóa khoảng trống giữa kiểm tra chỗ trống và ghi nhận đặt lịch. Người dùng khác không chen lấy chỗ giữa hai lần gọi riêng; khi thất bại có thể trả lịch khác.

#### Vì sao các phương án khác không phù hợp?

- **Modify book_appointment to return detailed failure information including currently available alternative slots when the requested slot is unavailable, enabling the agent to retry with a di time.**: Trả lịch thay thế giúp khôi phục sau tranh chấp nhưng không loại bỏ tình trạng tranh chấp.
- **Keep both tools but add retry logic to the agent's system prompt, instructing it to call get_available_slots again and select a different time if booking fails.**: Retry bằng chỉ dẫn lặp lại chuỗi kiểm-tra-rồi-đặt dễ tranh chấp và tăng độ trễ.
- **Add a hold_slot(provider_id, slot_time) tool that creates a 60 second temporary reservation, requiring the agent to call it between checking availability and booking.**: Giữ chỗ có thể giải quyết tranh chấp nếu nguyên tử nhưng thêm trạng thái hết hạn và lượt gọi so với một thao tác.

**Cần xem lại:** Đề và một lựa chọn bị cắt; cơ chế đặt lịch nguyên tử vẫn rõ nhưng cần khôi phục câu chữ.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**single find_and_book_appointment, information including currently, get_available_slots, between checking availability[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q279 · single choice · — not answered

Your schema includes a 'skills: string[] field. Production monitoring reveals three consistency issues: (1) compound phrases like "Python and SQL" are sometimes kept as one entry, sometimes split; (2) implied but unstated skills occasionally appear in extractions; (3) similar documents produce wildly different array lengths (5-10 vs 40+ entries). Your prompt currently says "Extract all skills mentioned." What's the most effective improvement?

- **A.** Add constraints: "Extract 10-20 skills maximum, one skill per entry, only explicitly named skills."
- **B.** Add post-extraction normalization that maps skills to a canonical taxonomy and deduplicates similar entries.
- ✅ **C.** Add few-shot examples demonstrating compound phrase handling, explicit mention criteria, and appropriate entry granularity.
- **D.** Enrich the schema to skill: string, confidence: float, source_quote: string to capture extraction confidence.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add few-shot examples demonstrating compound phrase handling, explicit mention criteria, and appropriate entry granularity.

Lỗi nằm ở ba quyết định ngữ nghĩa: tách cụm, chỉ lấy nội dung nói rõ và chọn độ chi tiết. Ví dụ input-output đối chiếu chính ba điểm này định nghĩa cách áp schema string[] ổn định, thay vì chỉ thêm giới hạn số phần tử.

#### Vì sao các phương án khác không phù hợp?

- **Add constraints: "Extract 10-20 skills maximum, one skill per entry, only explicitly named skills."**: Trần 10–20 có thể bỏ kỹ năng được nêu thật và không giải thích đầy đủ compound phrase.
- **Add post-extraction normalization that maps skills to a canonical taxonomy and deduplicates similar entries.**: Chuẩn hóa sau extraction không phục hồi chắc kỹ năng bỏ sót hoặc phát hiện suy diễn.
- **Enrich the schema to skill: string, confidence: float, source_quote: string to capture extraction confidence.**: Confidence và source_quote thêm bằng chứng nhưng chưa dạy cách tách và độ chi tiết.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**compound, Extract 10, Add post-extraction normalization, capture extraction confidence[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q280 · single choice · — not answered

Your search Flights tool calls an external airline API that occasionally returns a 503 Service Unavailable error. What is the most effective way to handle this error in your tool implementation?

- ✅ **A.** Automatically retry the request up to five times with exponential backoff before returning results to the agent.
- **B.** Return an error message in the tool result explaining the service is temporarily unavailable.
- **C.** Log the error internally and return an empty response, letting the model continue without the flight data.
- **D.** Return an empty flight list as if the search succeeded but found no matching flights.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Automatically retry the request up to five times with exponential backoff before returning results to the agent.

Lỗi 503 tạm thời phù hợp với retry có giới hạn và giãn cách tăng dần trong công cụ, tránh tốn lượt model cho từng lỗi truyền tải khắc phục được. Năm lần là chính sách của lựa chọn, không phải quy tắc chung.

#### Vì sao các phương án khác không phù hợp?

- **Return an empty flight list as if the search succeeded but found no matching flights.**: Trả danh sách rỗng báo sai rằng tìm kiếm thành công nhưng không có chuyến bay.
- **Log the error internally and return an empty response, letting the model continue without the flight data.**: Phản hồi trống che lỗi dịch vụ, khiến model không phân biệt thiếu dữ liệu với không có kết quả.
- **Return an error message in the tool result explaining the service is temporarily unavailable.**: Kết quả mô tả lỗi tạm thời phù hợp sau khi retry thất bại nhưng chưa tận dụng khả năng khôi phục gián đoạn ngắn.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**exponential backoff before, no matching flights, error internally, unavailable[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q281 · single choice · — not answered

Your search products tool queries an external catalog API that returns paginated results (50 items per request). Production logs show queries frequently match 200+ products, and the design that auto-fetches all pages causes 15-20 second delays. How should you redesign the pagination handling?

- **A.** Implement server-side relevance ranking and return only the top 50 most relevant items.
- **B.** Create separate search products and fetch more results tools for pagination.
- ✅ **C.** Return the first page with total match count and cursor for additional pages.
- **D.** Add a max pages parameter (default: 2) that controls how many pages are fetched internally.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return the first page with total match count and cursor for additional pages.

Trả một trang kèm tổng số kết quả và con trỏ tiếp tục. Agent nhận dữ liệu hữu ích sớm và chỉ lấy trang sau khi cần, tránh tải tự động hàng trăm sản phẩm.

#### Vì sao các phương án khác không phù hợp?

- **Create separate search products and fetch more results tools for pagination.**: Tách công cụ tìm và lấy thêm vẫn cần hợp đồng con trỏ; đổi tên công cụ chưa xác định cách phân trang hiệu quả.
- **Implement server-side relevance ranking and return only the top 50 most relevant items.**: Chỉ xếp hạng 50 mục có thể che các kết quả còn lại và cản việc chủ động xem tiếp.
- **Add a max pages parameter (default: 2) that controls how many pages are fetched internally.**: Mặc định hai trang vẫn lấy dữ liệu chưa cần và áp giới hạn không theo nhu cầu thực tế.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**total match count, search products, Implement server-side relevance, 2) that controls how many pages are fetched internally.[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q282 · single choice · — not answered

Your send_notification tool calls third-party messaging APIs. When these services time out during delivery, you cannot determine whether the message was actually sent. Currently, the tool returns is_error: true with a generic "Notification failed" message for all timeouts. Production monitoring reveals agents automatically retry these failures, frequently causing users to receive duplicate notifications. How should you modify the error response?

- **A.** Return is_error: true with a message encouraging retry: "Delivery service temporarily unavailable. Please retry the notification."
- **B.** Return is_error: true with the original message content echoed back.
- **C.** Return is_error: true with a message communicating uncertainty: "Timeout - status unknown. Message may have been sent. Avoid retry."
- ✅ **D.** Return is_error: true with a structured field retry_safe: true for timeouts, distinguishing them from permanent failures that should not be retried.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return is_error: true with a structured field retry_safe: true for timeouts, distinguishing them from permanent failures that should not be retried.

Khóa nguồn đặt retry_safe:true cho timeout, nhưng timeout ở đây nghĩa là chưa biết tin đã được gửi hay chưa. Retry có thể gửi trùng, đúng lỗi đề nêu; cần thông báo trạng thái chưa biết, kiểm tra delivery hoặc dùng idempotency trước khi thử lại, không khẳng định an toàn chỉ vì lỗi tạm thời.

#### Vì sao các phương án khác không phù hợp?

- **Return is_error: true with a message communicating uncertainty: "Timeout - status unknown. Message may have been sent. Avoid retry."**: Thông báo trạng thái chưa biết và tránh retry trực tiếp phù hợp nguy cơ gửi trùng hơn khóa nguồn.
- **Return is_error: true with a message encouraging retry: "Delivery service temporarily unavailable. Please retry the notification."**: Khuyến khích retry vô điều kiện làm tăng chính lỗi gửi trùng đang xảy ra.
- **Return is_error: true with the original message content echoed back.**: Lặp nội dung tin không cho biết có thể gửi lại an toàn hay không.

**Cần xem lại:** Khóa nguồn không an toàn và mâu thuẫn tình huống: timeout sau gửi có kết quả chưa biết; không được dạy retry_safe:true mặc định.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**structured field retry_safe, "Timeout - status unknown. Message may have been sent. Avoid retry.", notification, original message content[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q283 · single choice · — not answered

Your system extracts event metadata (date, location, organizer, attendee_count) from news articles using a JSON schema with all nullable fields. During evaluation, you observe the model frequently generates plausible but incorrect values for fields not mentioned in the article-for example, outputting "500" for attendee_count when the source contains no attendance information. What's the most effective way to reduce these false extractions?

- ✅ **A.** Add prompt instructions to return null for any field where information is not directly stated in the source.
- **B.** Make all schema fleids required (non-nullable) with strict validation rules to ensure the model only outputs verifiable data.
- **C.** Add a post-processing step using a second LLM call to verify each extracted value exists in the source document.
- **D.** Upgrade to a more capable model tier with improved instruction-following to reduce hallucination tendencies.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add prompt instructions to return null for any field where information is not directly stated in the source.

Dặn model trả null khi bài không trực tiếp nêu trường đó. Schema nullable đã cho phép thể hiện thiếu dữ kiện trung thực; điều thiếu là chính sách không suy số người dự có vẻ hợp lý.

#### Vì sao các phương án khác không phù hợp?

- **Make all schema fleids required (non-nullable) with strict validation rules to ensure the model only outputs verifiable data.**: Bắt mọi trường không được null tăng áp lực bịa thông tin thiếu.
- **Upgrade to a more capable model tier with improved instruction-following to reduce hallucination tendencies.**: Model mạnh hơn có thể giúp nhưng không thay hướng dẫn chỉ dựa bằng chứng rõ.
- **Add a post-processing step using a second LLM call to verify each extracted value exists in the source document.**: Model xác minh thêm lượt và chi phí trước khi áp quy tắc trích đơn giản hơn.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**information, strict validation rules, reduce hallucination tendencies, LLM[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q284 · single choice · — not answered

Your system has been operating with 100% human review for 3 months. Analysis shows that extractions with model confidence >90% have 97% accuracy overall. To reduce reviewer workload, you plan to automate high- confidence extractions. Before deploying, what validation step is most critical?

- **A.** Compare accuracy at different confidence thresholds (85%, 90%, 95%) to find the optimal cutoff that maximizes automation while minimizing errors.
- **B.** Verify that 97% accuracy meets requirements for all downstream systems that consume the extracted data.
- **C.** Run a two-week pilot routing 25% of high-confidence extractions directly to downstream systems and monitor error reports.
- ✅ **D.** Analyze accuracy by document type and field to verify high-confidence extractions perform consistently across all segments, not just in aggregate.

**Answer:** D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Analyze accuracy by document type and field to verify high-confidence extractions perform consistently across all segments, not just in aggregate.

Đo riêng độ chính xác ở nhóm tin cậy cao theo loại tài liệu và từng trường trước tự động hóa. Mức tổng 97% có thể che một nhóm yếu gây thiệt hại lớn.

#### Vì sao các phương án khác không phù hợp?

- **Verify that 97% accuracy meets requirements for all downstream systems that consume the extracted data.**: Chỉ so mức tổng 97% với yêu cầu downstream không phát hiện trường hoặc loại tài liệu hoạt động kém.
- **Compare accuracy at different confidence thresholds (85%, 90%, 95%) to find the optimal cutoff that maximizes automation while minimizing errors.**: Tối ưu ngưỡng confidence trên dữ liệu gộp vẫn có thể giữ nguyên lỗi nhóm bị che.
- **Run a two-week pilot routing 25% of high-confidence extractions directly to downstream systems and monitor error reports.**: Pilot cho qua trực tiếp làm downstream chịu rủi ro trước khi đo nhóm yếu.

**Tham khảo:**

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**confidence extractions, accuracy meets requirements, different confidence thresholds[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q285 · single choice · — not answered

Your system has been running for 3 weeks and human reviewers have corrected 847 extractions. Analysis reveals a recurring pattern: when recipes use informal measurements like "a handful" or "a splash," the model either invents specific amounts or leaves fields empty—accounting for 23% of all corrections. How should you use this feedback to improve extraction accuracy?

- **A.** Update your JSON schema to add a "measurement_type" enum field (precise/informal).
- **B.** Implement a post-processing layer that uses pattern matching to detect informal measurement phrases in source text and automatically populate values when the extraction is empty.
- ✅ **C.** Add few-shot examples to your prompt demonstrating correct handling of informal measurements— extracting them verbatim rather than converting or omitting them.
- **D.** Fine-tune the model on the 847 corrected extractions.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add few-shot examples to your prompt demonstrating correct handling of informal measurements— extracting them verbatim rather than converting or omitting them.

Dùng ví dụ đã sửa cho thấy đơn vị không chính xác như “một nắm” cần giữ nguyên, không đổi thành số tự bịa. Cách này nhắm đúng lỗi lặp phát hiện từ 847 lần duyệt.

#### Vì sao các phương án khác không phù hợp?

- **Update your JSON schema to add a "measurement_type" enum field (precise/informal).**: Enum chính xác/không chính xác phân loại đơn vị nhưng chưa minh họa phải trích giá trị nào.
- **Implement a post-processing layer that uses pattern matching to detect informal measurement phrases in source text and automatically populate values when the extraction is empty.**: Hậu xử lý theo mẫu dễ vỡ và chỉ điền ô trống, còn số bịa vẫn chưa sửa.
- **Fine-tune the model on the 847 corrected extractions.**: Fine-tune mọi bản sửa là can thiệp lớn trước khi thử ví dụ prompt đúng trọng tâm.

**Tham khảo:**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**informal measurements, JSON, automatically populate values, 847 corrected extractions[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q286 · single choice · — not answered

Your system must extract event details from calendar invitations and output JSON that strictly conforms to a schema with fields for title, date, time, location, and attendees. Downstream reject any malformed or non- conformant JSON. What approach provides the most reliable schema compliance?

- **A.** Append instructions like "Output only valid JSON matching the schema exactly" and implement retry logic to re-prompt when JSON parsing fails.
- **B.** Pre-fill Claude's response with an opening brace to force JSON output, then complete and parse the response.
- ✅ **C.** Define a tool with your target schema as input parameters and have Claude call it with the extracted data.
- **D.** Include detailed JSON formatting instructions and the target schema in your prompt, then parse Claude's text response as JSON.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Define a tool with your target schema as input parameters and have Claude call it with the extracted data.

Công cụ có schema đích tạo kênh cấu trúc cho trường sự kiện thay vì yêu cầu văn bản trông giống JSON. Muốn bảo đảm schema phải dùng strict tool use hoặc structured outputs được hỗ trợ và kiểm tra trạng thái kết thúc; input_schema thường chưa đủ.

#### Vì sao các phương án khác không phù hợp?

- **Pre-fill Claude's response with an opening brace to force JSON output, then complete and parse the response.**: Dấu ngoặc mở chỉ ràng buộc phần đầu, không bảo đảm đủ trường và không dùng được trên mọi model.
- **Append instructions like "Output only valid JSON matching the schema exactly" and implement retry logic to re-prompt when JSON parsing fails.**: Retry sau parse phát hiện lỗi sau sinh thay vì ràng buộc quá trình sinh theo schema.
- **Include detailed JSON formatting instructions and the target schema in your prompt, then parse Claude's text response as JSON.**: Hướng dẫn văn bản chi tiết tăng tuân thủ nhưng không bảo đảm ràng buộc cấu trúc tương đương.

**Cần xem lại:** Lựa chọn được khóa thiếu strict:true hoặc cấu hình structured outputs; schema tool thường không bảo đảm vô điều kiện kết quả hợp schema.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**input parameters, JSON, Pre-fill Claude[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q287 · single choice · — not answered

Your team frequently migrates React components to Vue. You've written a step-by-step workflow for Claude Code to follow during each migration, and you want every developer on the team to invoke it by typing /migrate- component. The workflow should stay in sync as the team iterates on it. Where should you place the skill file?

- ✅ **A.** In .claude/skills/migrate-component/SKILL.md at the project root, committed to version control
- **B.** In the project's .claude/settings.json using a skillOverrides entry to register and define the workflow
- **C.** As a detailed instruction block in the project's root CLAUDE.md file
- **D.** In ~/.claude/skills/migrate-component/SKILL.md on each developer's machine

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** In .claude/skills/migrate-component/SKILL.md at the project root, committed to version control

Commit .claude/skills/migrate-component/SKILL.md trong dự án để mọi developer nhận cùng quy trình có phiên bản và gọi /migrate-component. Repository là nguồn chung khi cập nhật.

#### Vì sao các phương án khác không phù hợp?

- **In ~/.claude/skills/migrate-component/SKILL.md on each developer's machine**: Bản riêng ở home từng người dễ lệch và không đồng bộ qua cập nhật repository thường.
- **In the project's .claude/settings.json using a skillOverrides entry to register and define the workflow**: skillOverrides không phải cách được tài liệu nêu để định nghĩa nội dung skill trong settings.
- **As a detailed instruction block in the project's root CLAUDE.md file**: Khối hướng dẫn CLAUDE.md nạp chỉ dẫn nhưng không định nghĩa skill gọi theo tên.

**Tham khảo:**

- [Extend Claude with skills](https://code.claude.com/docs/en/skills)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**claude, SKILL[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q288 · single choice · — not answered

Your team is configuring MCP servers in Claude Code. You want to add a shared venue lookup server that all team members should have access to, and you personally want to add an experimental music playlist server that only you are testing. Which configuration approach correctly applies MCP server scopes?

- **A.** Add both servers to your local ~/.claude.json
- ✅ **B.** Add venue server to .mcp.json and playlist server to ~/.claude.json
- **C.** Add both servers to the project-level .mcp.json file
- **D.** Add venue server to ~/.claude.json and playlist server to .mcp.json

**Answer:** B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Add venue server to .mcp.json and playlist server to ~/.claude.json

Commit server tìm địa điểm trong .mcp.json của dự án và giữ server playlist thử nghiệm trong ~/.claude.json riêng. Hai nơi lưu tách cấu hình chia sẻ nhóm với thử cá nhân.

#### Vì sao các phương án khác không phù hợp?

- **Add both servers to the project-level .mcp.json file**: Đặt cả hai vào .mcp.json chia sẻ cả thử nghiệm cá nhân cho đồng đội.
- **Add venue server to ~/.claude.json and playlist server to .mcp.json**: Đảo hai tệp che server chung và công khai server riêng.
- **Add both servers to your local ~/.claude.json**: Giữ cả hai riêng khiến cấu hình địa điểm không đi cùng repository tới đồng đội.

**Tham khảo:**

- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**playlist server, Add both servers, Add venue server to ~/.claude.json and playlist server to .mcp.json[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q289 · single choice · — not answered

Your team is extracting structured data from 50,000 legacy legal contracts under a two-week deadline. Initial testing with 500 sample documents shows 82% pass JSON schema first attempt, while the remaining 18% fall due to diverse issues—missing required fields, malformed dates, and incorrectly identified parties. Documents that fail typically need refinements targeting their specific failure modes before extraction succeeds. Which batch processing strategy is the most cost-efficient while still meeting the deadline?

- **A.** Use the real-time API for all 50,000 documents since the batch API's 24-hour processing window creates unacceptable deadline risk.
- **B.** Split documents into 10 sequential batches of 5,000 each, analysing results and refining prompts between batches to improve extraction quality progressively.
- ✅ **C.** Submit all 50,000 documents via batch API, then submit failed extractions in successive batches—refining prompts between each batch—until all documents pass validation.
- **D.** Process 2,000 sample documents via real time API to identify failure patterns and refine prompts, then batch process all 50,000 with the optimized prompts.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Submit all 50,000 documents via batch API, then submit failed extractions in successive batches—refining prompts between each batch—until all documents pass validation.

Khóa nguồn dùng batch giảm giá cho toàn bộ rồi chỉ gửi lại câu lỗi sau chỉnh prompt đúng vấn đề. Không phải trả phí lặp các tài liệu đã thành công. Tuy nhiên cần đủ thời gian retry; nói “đến khi tất cả đạt” chưa bảo đảm hoàn tất.

#### Vì sao các phương án khác không phù hợp?

- **Split documents into 10 sequential batches of 5,000 each, analysing results and refining prompts between batches to improve extraction quality progressively.**: Mười batch 5.000 tài liệu chạy nối tiếp tăng thời gian chờ tuần tự và các vòng chỉnh trong hạn hai tuần.
- **Use the real-time API for all 50,000 documents since the batch API's 24-hour processing window creates unacceptable deadline risk.**: Xử lý real-time có thể giảm chờ nhưng bỏ mức giảm batch cho toàn bộ 50.000 tài liệu.
- **Process 2,000 sample documents via real time API to identify failure patterns and refine prompts, then batch process all 50,000 with the optimized prompts.**: Pilot real-time ban đầu có thể hợp lý và tránh lỗi lặp; đề chưa lượng hóa đủ chi phí để loại cách này.

**Cần xem lại:** Chưa đủ cơ sở cho khẳng định tuyệt đối về chi phí và thời hạn của khóa. Batch có thể hết hạn, pilot real-time có thể cạnh tranh; giữ khóa và rà soát giả định.

**Tham khảo:**

- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, extraction quality progressively, Process 2, sample documents[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q290 · single choice · — not answered

Your team's CLAUDE.md includes a rule: "Use 4-space indentation and always run Prettier formatting." Despite this, code reviews reveal that roughly 30% of files Claude Code generates use inconsistent formatting — sometimes 2-space indentation, sometimes missing trailing commas. Adding emphasis ("IMPORTANT: You MUST use Prettier formatting") reduces violations to about 15%, but doesn't eliminate them. What is the most effective way to ensure all generated code is consistently formatted?

- **A.** Split the formatting rules into path-scoped .claude/rules/ files that load when Claude works on matching file types.
- **B.** Add a Stop hook with a prompt-based check that evaluates whether generated code follows formatting standards and prompts Claude to fix violations.
- ✅ **C.** Configure a Post ToolUse hook with an Edit|Write matcher that automatically runs Prettier on each file Claude modifies.
- **D.** Extract the formatting rules into a dedicated skill that Claude loads automatically when generating code, with more detailed examples of correct formatting.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Configure a Post ToolUse hook with an Edit|Write matcher that automatically runs Prettier on each file Claude modifies.

Chạy Prettier bằng lệnh xác định từ PostToolUse hook khớp Edit và Write. Định dạng được thực thi sau sửa thay vì phụ thuộc model nhớ hướng dẫn văn xuôi.

#### Vì sao các phương án khác không phù hợp?

- **Extract the formatting rules into a dedicated skill that Claude loads automatically when generating code, with more detailed examples of correct formatting.**: Skill thêm ví dụ vẫn là hướng dẫn, không bảo đảm chạy formatter sau mỗi sửa.
- **Add a Stop hook with a prompt-based check that evaluates whether generated code follows formatting standards and prompts Claude to fix violations.**: Kiểm bằng prompt lúc Stop đánh giá sau cùng, có thể bỏ tệp hoặc cần thêm lượt model.
- **Split the formatting rules into path-scoped .claude/rules/ files that load when Claude works on matching file types.**: Văn bản theo đường dẫn nạp hướng dẫn liên quan nhưng không tự chạy formatter.

**Tham khảo:**

- [Hooks reference](https://code.claude.com/docs/en/hooks)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Post ToolUse, Claude loads automatically, generated code, rules into path-scoped[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q291 · single choice · — not answered

Your test generation produces unit tests for new code, but reviews show 55% are low-value: trivial assertions that only verify functions don't throw exceptions, tests duplicating existing coverage, or tests ignoring your team's fixture conventions. 

How do you reduce the rate of low-value tests being generated in the first place?

- **A.** Restrict test generation to directories where historical quality metrics show higher acceptance rates, disabling it for areas where generated tests consistently require heavy editing.
- **B.** Add post-generation coverage analysis that automatically filters out any generated test that doesn't increase line coverage beyond what existing tests provide.
- ✅ **C.** Document testing standards in CLAUDE.md including valuable test criteria, available fixtures with intended use cases, and examples distinguishing meaningful behavioral tests from trivial assertions.
- **D.** Implement a two-phase generation where a second Claude call scores each test against quality criteria, filtering out low-scoring tests before presenting results to developers.

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Document testing standards in CLAUDE.md including valuable test criteria, available fixtures with intended use cases, and examples distinguishing meaningful behavioral tests from trivial assertions.

CLAUDE.md nêu tiêu chí behavioral test, fixture và ví dụ giá trị dạy chất lượng trước khi sinh, tránh trivial asserts và lặp test đã có.

#### Vì sao các phương án khác không phù hợp?

- **Add post-generation coverage analysis that automatically filters out any generated test that doesn't increase line coverage beyond what existing tests provide.**: Line coverage không đo đầy đủ giá trị assertion.
- **Restrict test generation to directories where historical quality metrics show higher acceptance rates, disabling it for areas where generated tests consistently require heavy editing.**: Tắt theo thư mục tránh vấn đề thay vì cải thiện test cần thiết.
- **Implement a two-phase generation where a second Claude call scores each test against quality criteria, filtering out low-scoring tests before presenting results to developers.**: Model chấm sau tăng chi phí và vẫn sinh nhiều test kém ban đầu.

**Tham khảo:**

- [Claude Code — Memory](https://code.claude.com/docs/en/memory)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**CLAUDE, trivial assertions, post-generation coverage analysis, directories where historical[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q292 · single choice · — not answered

Your track_shipment(tracking_id) tool queries an external logistics API that sometimes fails - the API may be temporarily unavailable, the tracking ID may be malformed, or the shipment may not exist. Currently, your tool raises a Python exception when errors occur. Users report the agent gives unhelpful responses like "I'm having trouble with that request" instead of suggesting alternatives such as verifying the tracking number format or checking by order number. How should you handle errors in tool results?

- ✅ **A.** Return a generic error response (e.g., {"success": false, "error": "lookup_failed"}) for all failure cases to maintain a consistent schema and avoid exposing internal error details.
- **B.** Create dedicated error-recovery tools (retry_tracking_lookup, search_by_order_number) that the model can invoke after the primary tracking tool returns a failure indicator.
- **C.** Implement retry logic with exponential backoff inside the tool implementation so transient errors are automatically handled and only return a result after all retry attempts are exhausted.
- **D.** Return structured error information as normal tool output including error type, recoverability status, and actionable context for the user.

**Answer:** A

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Return a generic error response (e.g., {"success": false, "error": "lookup_failed"}) for all failure cases to maintain a consistent schema and avoid exposing internal error details.

Khóa nguồn chọn lỗi generic lookup_failed để có schema nhất quán, nhưng cách này giấu đúng thông tin đề đang thiếu: sai tracking ID, không có shipment hay dịch vụ tạm lỗi. Do đó không thể giải thích khóa này là cách tốt nhất để đưa bước phục hồi; hợp đồng lỗi cần loại lỗi, khả năng retry và hành động khả thi.

#### Vì sao các phương án khác không phù hợp?

- **Return structured error information as normal tool output including error type, recoverability status, and actionable context for the user.**: Đây thực ra là cách giải quyết sát đề: lỗi có cấu trúc và ngữ cảnh hành động; nên giữ ngữ nghĩa lỗi thay vì giả thành công.
- **Create dedicated error-recovery tools (retry_tracking_lookup, search_by_order_number) that the model can invoke after the primary tracking tool returns a failure indicator.**: Tool phục hồi riêng có thể hữu ích nhưng vẫn cần lỗi gốc nói lúc nào nên dùng.
- **Implement retry logic with exponential backoff inside the tool implementation so transient errors are automatically handled and only return a result after all retry attempts are exhausted.**: Backoff xử lý lỗi tạm thời, không chữa ID sai hoặc shipment không tồn tại.

**Cần xem lại:** Khóa nguồn mâu thuẫn với yêu cầu hướng dẫn phục hồi và lựa chọn structured error. Cần xác minh lại đáp án, không xuất bản như đã đúng.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**avoid exposing internal, ID, structured error information, Create dedicated error-recovery, implementation so transient[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q293 · single choice · — not answered

Your update_user_profile tool accepts a user_id (required) and an optional fields_to_update object. In testing, Claude frequently omits user_id or passes incorrectly structured data. What is most critical for helping Claude understand what parameter values to provide?

- **A.** Detailed error responses explaining why invalid parameter values were rejected
- **B.** Strict JSON Schema type constraints marking user_id as required and defining fields_to_update as an object type
- ✅ **C.** Clear parameter descriptions explaining expected format, such as "user_id : UUID of the user to update (required)"
- **D.** Verbose parameter names encoding format hints, such as user_id_string_uuid_format

**Answer:** C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Clear parameter descriptions explaining expected format, such as "user_id : UUID of the user to update (required)"

Mô tả tham số rõ giải thích ý nghĩa và định dạng user_id, fields_to_update để model chọn đúng giá trị. Ràng buộc required/kiểu vẫn cần để bắt cấu trúc; mô tả không tự bảo đảm hợp lệ.

#### Vì sao các phương án khác không phù hợp?

- **Verbose parameter names encoding format hints, such as user_id_string_uuid_format**: Tên tham số dài mã hóa gợi ý không giải thích rõ ý nghĩa nghiệp vụ hoặc dạng cập nhật lồng.
- **Strict JSON Schema type constraints marking user_id as required and defining fields_to_update as an object type**: Required và kiểu trực tiếp xử lý thiếu trường, sai dạng; chúng bổ sung mô tả và không thể bị loại một cách hợp lý.
- **Detailed error responses explaining why invalid parameter values were rejected**: Thông báo lỗi giúp sửa lần gọi bị từ chối nhưng không chủ động giải thích giá trị cần cấp.

**Cần xem lại:** Đề nhấn mạnh thiếu trường bắt buộc và sai dạng nên ràng buộc schema là lựa chọn cạnh tranh mạnh; giữ khóa nhưng cần duyệt “quan trọng nhất”.

**Tham khảo:**

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**UUID, fields_to_update, user_id_string_uuid_format, Strict JSON Schema, error responses explaining[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>

# Nhóm: Chọn nhiều đáp án (multiple choice) — 16 câu


---

## Q294 · pick 2 · — not answered

A engineer is creating a reusable custom Skill in . claude/skills/refactor/SKILL.md. The skill requires an isolated context window to avoid polluting the main session with exploration noise, and must be restricted to only reading files (no modifications). Which frontmatter configurations are required? Choose 2 correct answers.

- ✅ **A.** context: fork
- **B.** permissions: read-only
- ✅ **C.** allowed-tools: Read, Grep, Glob
- **D.** isolation: true

**Answer:** A, C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** context: fork; allowed-tools: Read, Grep, Glob

context:fork tạo ngữ cảnh subagent riêng cho skill và giảm nhiễu khám phá ở hội thoại chính. Khóa còn chọn allowed-tools:Read,Grep,Glob, nhưng tài liệu hiện hành nói trường này chỉ cấp quyền không hỏi cho tool được liệt kê, không loại bỏ Write/Edit/Bash; vì vậy chưa bảo đảm read-only.

#### Vì sao các phương án khác không phù hợp?

- **isolation: true**: isolation:true không phải cấu hình thay cho context:fork trong skill được mô tả.
- **permissions: read-only**: permissions:read-only không phải frontmatter skill được tài liệu này quy định.

**Cần xem lại:** allowed-tools không phải allowlist giới hạn tool. Cần disallowed-tools hoặc permission deny phù hợp để thực sự bỏ thao tác ghi; giữ khóa nguồn nhưng câu cần sửa.

**Tham khảo:**

- [Extend Claude with skills](https://code.claude.com/docs/en/skills)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**context, allowed-tools, read-only, true, frontmatter[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q295 · pick 2 · — not answered

A properly structured SKILL.md file relies on YAML frontmatter metadata to inform Claude of its capabilities. Which of the following are REQUIRED fields in the skill frontmatter? Choose 2 correct answers.

- **A.** allowed-tools
- **B.** model
- ✅ **C.** description
- ✅ **D.** name

**Answer:** C, D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** name; description

Nội dung được khóa nguồn chọn: name; description. Theo chuẩn Agent Skills, name nhận diện skill và description giúp host quyết định khi nào dùng nó. allowed-tools và model là cấu hình bổ sung theo môi trường. Tuy nhiên Claude Code hiện cho phép suy ra tên từ thư mục và mô tả từ nội dung, nên câu cần nêu rõ đang hỏi chuẩn trao đổi Agent Skills, không phải mọi bộ nạp Claude Code.

#### Vì sao các phương án khác không phù hợp?

- **allowed-tools**: allowed-tools — Danh sách quyền công cụ là tùy chọn; không phải metadata cốt lõi bắt buộc cho mọi skill theo chuẩn.
- **model**: model — Model là tùy chọn của một số host; kỹ năng không cần khóa một model cụ thể để mô tả năng lực.

**Cần xem lại:** Chuẩn Agent Skills yêu cầu name/description, nhưng frontmatter Claude Code hiện đánh dấu hai trường là không bắt buộc. Cần chỉ rõ chuẩn/host mà câu hỏi áp dụng.

**Tham khảo:**

- [Agent Skills specification](https://agentskills.io/specification)
- [Extend Claude with skills](https://code.claude.com/docs/en/skills)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**name, description, allowed-tools, model, frontmatter[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q296 · pick 2 · — not answered

A well-designed structured error response for an MCP tool should include which of the following standard fields? Choose 2 correct answers.

- ✅ **A.** errorCategory
- **B.** system_prompt_override
- **C.** temperature_adjustment
- ✅ **D.** isError

**Answer:** A, D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** isError; errorCategory

Nội dung được khóa nguồn chọn: isError; errorCategory. isError là trường của kết quả MCP dùng báo thất bại ở mức công cụ. errorCategory có thể hữu ích như dữ liệu do ứng dụng tự định nghĩa để phân loại nguyên nhân, nhưng không phải trường chuẩn CallToolResult như đề khẳng định. Do đó khóa chỉ phản ánh ý đồ kết hợp cờ lỗi với phân loại lỗi, không chứng minh cả hai là chuẩn MCP.

#### Vì sao các phương án khác không phù hợp?

- **system_prompt_override**: system_prompt_override — Một công cụ không được dùng trường giả định này để ghi đè system prompt; nó không phải cấu trúc báo lỗi chuẩn.
- **temperature_adjustment**: temperature_adjustment — Điều chỉnh temperature không mô tả lỗi thực thi và không phải trường CallToolResult.

**Cần xem lại:** errorCategory không phải trường chuẩn của MCP CallToolResult. Câu “Choose 2 standard fields” và khóa cần biên tập; không tự đổi khóa.

**Tham khảo:**

- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**isError, errorCategory, MCP, system_prompt_override, temperature_adjustment, Choose 2[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q297 · pick 2 · — not answered

When building the raw tool-handling conversation loop with the API/SDK, Claude may return a ToollJse block. To properly continue the multi-turn agentic loop, what are the requirements for formatting and returning the result of the executed function to Claude? Choose 2 correct answers.

- **A.** The tool result must strictly be a serialized JSON object; raw text strings will automatically trigger a loop termination.
- ✅ **B.** The tool result block must include a that matches the ID generated by Claude's initial tool request.
- ✅ **C.** The result must be appended to the messages array inside a user role message containing a tool_result block.
- **D.** The result must be passed back inside an assistant role message with an is_error'. false flag.

**Answer:** B, C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** The result must be appended to the messages array inside a user role message containing a tool_result block.; The tool result block must include a that matches the ID generated by Claude's initial tool request.

Nội dung được khóa nguồn chọn: The result must be appended to the messages array inside a user role message containing a tool_result block.; The tool result block must include a that matches the ID generated by Claude's initial tool request.. Yêu cầu continue the tool loop (tiếp tục vòng gọi công cụ) cần giữ liên kết giữa yêu cầu và kết quả. Messages API nhận tool_result trong message role user, với tool_use_id trỏ tới id của tool_use. Lựa chọn được chọn có ý định nói về liên kết ID nhưng đã mất tên trường; không nên học nguyên văn phần thiếu.

#### Vì sao các phương án khác không phù hợp?

- **The result must be passed back inside an assistant role message with an is_error'. false flag.**: The result must be passed back inside an assistant role message with an is_error'. false flag. — assistant role không phải vị trí trả kết quả client tool; is_error=false cũng không sửa sai vai trò.
- **The tool result must strictly be a serialized JSON object; raw text strings will automatically trigger a loop termination.**: The tool result must strictly be a serialized JSON object; raw text strings will automatically trigger a loop termination. — tool_result có thể chứa chuỗi văn bản; không bắt buộc mọi kết quả là JSON và văn bản không tự kết thúc loop.

**Cần xem lại:** Nguồn ghi “must include a that matches” nhưng thiếu tool_use_id, và ToollJse bị lỗi chữ. Giữ khóa gốc; cần khôi phục câu trước khi xuất bản.

**Tham khảo:**

- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**role message containing, ID, assistant role message, JSON, ToollJse[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q298 · pick 2 · — not answered

When designing a human review workflow with limited reviewer capacity, which of the following items should be prioritized for human review? (Choose 2 correct answers)

- ✅ **A.** Extractions where the model reports low field-level confidence.
- **B.** Documents where the tool_choice was set to "auto".
- **C.** Randomly selected extractions from documents categorized as having 99% historical accuracy.
- ✅ **D.** Extractions involving ambiguous or contradictory source documents.

**Answer:** A, D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Extractions where the model reports low field-level confidence.; Extractions involving ambiguous or contradictory source documents.

Với sức người hạn chế, ưu tiên tài liệu mơ hồ hoặc mâu thuẫn nhắm đúng nơi bằng chứng khó quyết định. Confidence thấp cũng có thể là tín hiệu sàng lọc, nhưng phải hiệu chuẩn trên dữ liệu nhãn; tự báo thấp không tự chứng minh extraction sai.

#### Vì sao các phương án khác không phù hợp?

- **Randomly selected extractions from documents categorized as having 99% historical accuracy.**: Lấy mẫu vùng đã có độ chính xác cao ít nhắm trúng rủi ro so với tài liệu mâu thuẫn.
- **Documents where the tool_choice was set to "auto".**: tool_choice:auto chỉ nói cách chọn tool, không đo chất lượng extraction.

**Cần xem lại:** Khóa chọn confidence thấp nhưng đề không nêu hiệu chuẩn; không dùng ngưỡng self-confidence thô làm bảo đảm chất lượng.

**Tham khảo:**

- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**low field-level confidence, Extractions involving ambiguous, Randomly selected extractions, tool_choice was set[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q299 · pick 2 · — not answered

When designing an agent to interact with a backend database, it is critical to distinguish between access failures and valid empty results. Which of the following statements correctly describe handling these scenarios? Choose 2 correct answers.

- ✅ **A.** An access failure (e.g., database timeout) should return isError: true so the agent knows the check was not actually performed.
- **B.** An access failure should silently return an empty array C] to smoothly transition to alternative tools.
- ✅ **C.** A valid empty result (searched successfully, but no matches) should return isError: false.
- **D.** Both access failures and empty results should throw fatal exceptions to the coordinator to halt execution.

**Answer:** A, C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** An access failure (e.g., database timeout) should return isError: true so the agent knows the check was not actually performed.; A valid empty result (searched successfully, but no matches) should return isError: false.

Timeout nghĩa là chưa biết database sẽ trả gì, nên phải báo lỗi truy cập. Ngược lại, truy vấn thành công không có bản ghi là kết quả rỗng hợp lệ; phân biệt này ngăn agent retry vô ích hoặc nói không có dữ liệu khi thực ra chưa truy cập được.

#### Vì sao các phương án khác không phù hợp?

- **An access failure should silently return an empty array C] to smoothly transition to alternative tools.**: Mảng rỗng cho timeout giả thành công và có thể làm bỏ bước phục hồi.
- **Both access failures and empty results should throw fatal exceptions to the coordinator to halt execution.**: Dừng toàn bộ workflow cho cả kết quả rỗng hợp lệ là phản ứng quá mức.

**Tham khảo:**

- [MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**not actually performed, searched successfully, smoothly transition, access failures[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q300 · pick 2 · — not answered

When integrating Claude Code into continuous integration and delivery pipelines, which of the following practices are highly recommended for reliability and automation? Choose 2 correct answers.

- ✅ **A.** Isolating the code generator session from the code reviewer session to eliminate confirmation bias.
- **B.** Using the Message Batches API to execute blocking pre-merge pull request checks to save costs.
- ✅ **C.** Executing Claude Code using the -p flag to ensure the process runs non-interactively.
- **D.** Having the same session that generated the code perform the final review to ensure context consistency.

**Answer:** A, C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Executing Claude Code using the -p flag to ensure the process runs non-interactively.; Isolating the code generator session from the code reviewer session to eliminate confirmation bias.

Nội dung được khóa nguồn chọn: Executing Claude Code using the -p flag to ensure the process runs non-interactively.; Isolating the code generator session from the code reviewer session to eliminate confirmation bias.. Automation (tự động hóa) cần -p để chạy không tương tác. Tách phiên tạo mã và phiên kiểm tra tạo một góc đánh giá độc lập hơn, giảm ảnh hưởng của giả định đã dùng khi viết mã; từ eliminate trong lựa chọn không phải bảo đảm loại hết thiên kiến hay lỗi.

#### Vì sao các phương án khác không phù hợp?

- **Having the same session that generated the code perform the final review to ensure context consistency.**: Having the same session that generated the code perform the final review to ensure context consistency. — Cùng phiên có ích về ngữ cảnh nhưng cũng mang theo các giả định của quá trình tạo mã, nên không thay thế một lần kiểm tra độc lập.
- **Using the Message Batches API to execute blocking pre-merge pull request checks to save costs.**: Using the Message Batches API to execute blocking pre-merge pull request checks to save costs. — Kiểm tra pre-merge đang chặn cần kết quả kịp thời; batch bất đồng bộ không phù hợp mặc định cho bước chặn này.

**Tham khảo:**

- [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference)
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Executing Claude Code, eliminate confirmation bias, ensure context consistency, Message Batches API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q301 · pick 2 · — not answered

Which of the following are recommended architectural practices for preserving information provenance and handling uncertainty in a multi-agent system at quicktechie.com? Choose 2 correct answers.

- **A.** Silently dropping contested findings to ensure the final synthesis report appears highly confident.
- ✅ **B.** Requiring subagents to output structured claim-source mappings (including source URLs, document names, and excerpts) that downstream agents must preserve.
- ✅ **C.** Structuring reports with explicit sections that distinguish well-established findings from contested ones, preserving the original methodological context.
- **D.** Omitting publication dates from the metadata to save valuable token space in the coordinator's context window.

**Answer:** B, C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Requiring subagents to output structured claim-source mappings (including source URLs, document names, and excerpts) that downstream agents must preserve.; Structuring reports with explicit sections that distinguish well-established findings from contested ones, preserving the original methodological context.

Nội dung được khóa nguồn chọn: Requiring subagents to output structured claim-source mappings (including source URLs, document names, and excerpts) that downstream agents must preserve.; Structuring reports with explicit sections that distinguish well-established findings from contested ones, preserving the original methodological context.. Provenance và uncertainty (nguồn gốc và độ bất định) là hai dữ liệu phải được bảo toàn cùng kết luận. Ánh xạ claim-source giữ đường truy chứng; chia phần established/contested giữ mâu thuẫn và khác biệt phương pháp thay vì biến chúng thành một khẳng định chắc chắn giả.

#### Vì sao các phương án khác không phù hợp?

- **Silently dropping contested findings to ensure the final synthesis report appears highly confident.**: Silently dropping contested findings to ensure the final synthesis report appears highly confident. — Âm thầm bỏ phát hiện tranh chấp làm báo cáo tự tin hơn bề ngoài nhưng mất bằng chứng và che giới hạn.
- **Omitting publication dates from the metadata to save valuable token space in the coordinator's context window.**: Omitting publication dates from the metadata to save valuable token space in the coordinator's context window. — Ngày xuất bản có thể giải thích hai số liệu khác nhau do thời điểm; bỏ ngày làm yếu khả năng đối chiếu.

**Tham khảo:**

- [Citations](https://platform.claude.com/docs/en/build-with-claude/citations)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**URLs, distinguish well-established findings, uncertainty, Silently dropping contested, Omitting publication dates[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q302 · pick 2 · — not answered

Which of the following patterns represent best practices for implementing handoffs and enforcement in multi-step workflows? Choose 2 correct answers.

- **A.** Using prompt-based instructions to guarantee that a lookup_order tool is always called before
- **B.** Implementing programmatic prerequisites that explicitly block downstream tool calls until required verification steps are completed.
- **C.** Relying on the agent's self-reported confidence score to trigger mid-process escalation decisions.
- ✅ **D.** process _ refund.
- ✅ **E.** Compiling structured handoff summaries containing root causes and recommended actions when escalating to human agents.

**Answer:** D, E

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** process _ refund.; Compiling structured handoff summaries containing root causes and recommended actions when escalating to human agents.

Một phần khóa nguồn là tóm tắt handoff gồm nguyên nhân và hành động đề nghị, phù hợp việc chuyển người xử lý. Phần còn lại chỉ là mảnh “process _ refund.”, không đủ nghĩa để chứng minh là best practice. Về nguyên tắc, kiểm tra prerequisite bằng chương trình mới bảo đảm bước xác minh trước hành động; không thể hợp lý hóa khóa bị hỏng này.

#### Vì sao các phương án khác không phù hợp?

- **Using prompt-based instructions to guarantee that a lookup_order tool is always called before**: Prompt yêu cầu thứ tự không bảo đảm mọi lần model sẽ làm theo; câu còn bị cắt giữa chừng.
- **Implementing programmatic prerequisites that explicitly block downstream tool calls until required verification steps are completed.**: Prerequisite bằng code thực sự là cách thực thi phù hợp, dù khóa nguồn không chọn; cần duyệt mâu thuẫn này.
- **Relying on the agent's self-reported confidence score to trigger mid-process escalation decisions.**: Confidence tự báo chưa hiệu chuẩn không phải tiêu chí đáng tin duy nhất cho escalation.

**Cần xem lại:** PDF có năm lựa chọn nhưng một lựa chọn chỉ là đuôi câu “process _ refund.”. Khóa nguồn chọn mảnh đó cùng handoff, trong khi ý giải thích phù hợp là handoff và prerequisite bằng chương trình. Giữ khóa để truy vết, cần biên tập trước chấm.

**Tham khảo:**

- [Hooks reference](https://code.claude.com/docs/en/hooks)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**process _ refund, Compiling structured handoff, prompt-based instructions, Implementing, mid-process escalation decisions[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q303 · pick 2 · — not answered

Which of the following represent anti-patterns when designing escalation and ambiguity resolution logic for Claude? Choose 2 correct answers.

- ✅ **A.** Automatically escalating a case whenever the model's self-reported confidence score drops below a specific threshold.
- ✅ **B.** Routing a case to a human agent purely because the user uses highly negative or frustrated language.
- **C.** Escalating a transaction when it exceeds a programmatic business threshold enforced via a PostToolUse hook.
- **D.** Escalating immediately when a customer explicitly demands to speak to a human representative.

**Answer:** A, B

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Automatically escalating a case whenever the model's self-reported confidence score drops below a specific threshold.; Routing a case to a human agent purely because the user uses highly negative or frustrated language.

Khóa nguồn loại hai đại diện yếu: confidence tự báo chưa hiệu chuẩn và giọng điệu tiêu cực không chứng minh vượt khả năng. Yêu cầu nói chuyện với người là tín hiệu trực tiếp; ngưỡng nghiệp vụ là tín hiệu quyền hạn, nhưng thực thi trước giao dịch mới ngăn được vi phạm.

#### Vì sao các phương án khác không phù hợp?

- **Escalating immediately when a customer explicitly demands to speak to a human representative.**: Chuyển ngay khi khách yêu cầu người thật là tôn trọng yêu cầu rõ, không phải anti-pattern.
- **Escalating a transaction when it exceeds a programmatic business threshold enforced via a PostToolUse hook.**: Ngưỡng nghiệp vụ là tiêu chí hợp lệ, nhưng PostToolUse chạy sau tác dụng phụ nên không phù hợp để chặn giao dịch.

**Cần xem lại:** Lựa chọn ngoài khóa dùng PostToolUse cho ngưỡng giao dịch; cần sửa thời điểm hook khi biên tập, không dạy nó ngăn được hành động đã chạy.

**Tham khảo:**

- [Hooks reference](https://code.claude.com/docs/en/hooks)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**self-reported confidence score, agent purely because, customer explicitly demands, PostToolUse[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q304 · pick 2 · — not answered

Which of the following scenarios represent appropriate, architecturally sound use cases for Agent SDK hooks? Choose 2 correct answers.

- ✅ **A.** Normalizing heterogeneous numeric status codes from different MCP tools before appending them to the conversation context.
- **B.** Enforcing the conversational tone, politeness, and persona the agent should adopt.
- **C.** Guaranteeing that a model-extracted JSON object contains no semantic reasoning errors.
- ✅ **D.** Intercepting outgoing tool calls to deterministically block policy-violating actions, such as unauthorized financial transactions.

**Answer:** A, D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Normalizing heterogeneous numeric status codes from different MCP tools before appending them to the conversation context.; Intercepting outgoing tool calls to deterministically block policy-violating actions, such as unauthorized financial transactions.

Nội dung được khóa nguồn chọn: Normalizing heterogeneous numeric status codes from different MCP tools before appending them to the conversation context.; Intercepting outgoing tool calls to deterministically block policy-violating actions, such as unauthorized financial transactions.. Hooks phù hợp với logic xác định ở ranh giới thực thi: chuẩn hóa mã trạng thái trước khi đưa vào context và chặn giao dịch trái chính sách trước tool. Hook không tự hiểu được mọi lỗi ngữ nghĩa, còn giọng điệu hội thoại thuộc hướng dẫn cho mô hình.

#### Vì sao các phương án khác không phù hợp?

- **Guaranteeing that a model-extracted JSON object contains no semantic reasoning errors.**: Guaranteeing that a model-extracted JSON object contains no semantic reasoning errors. — Kiểm tra cấu trúc hoặc điều kiện đã biết không chứng minh JSON hoàn toàn không có sai luận ngữ nghĩa.
- **Enforcing the conversational tone, politeness, and persona the agent should adopt.**: Enforcing the conversational tone, politeness, and persona the agent should adopt. — Giọng điệu và persona là hành vi ngôn ngữ cần prompt và đánh giá; hook không bảo đảm mọi câu đều lịch sự.

**Tham khảo:**

- [Intercept and control agent behavior with hooks](https://code.claude.com/docs/en/agent-sdk/hooks)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**MCP, deterministically block policy-violating, JSON, agent[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q305 · pick 2 · — not answered

Which of the following statements accurately describe the characteristics and constraints of the Message Batches API? Choose 2 correct answers.

- **A.** It is optimized to support interactive, real-time chatbot workflows at scale.
- ✅ **B.** It uses custom_id fields to correlate asynchronous requests with their respective responses.
- ✅ **C.** It offers a 50% cost savings compared to standard synchronous API calls.
- **D.** It provides a guaranteed I-hour latency SLA for enterprise tier accounts.

**Answer:** B, C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** It offers a 50% cost savings compared to standard synchronous API calls.; It uses custom_id fields to correlate asynchronous requests with their respective responses.

Nội dung được khóa nguồn chọn: It offers a 50% cost savings compared to standard synchronous API calls.; It uses custom_id fields to correlate asynchronous requests with their respective responses.. 50% savings và custom_id là hai đặc điểm liên quan trực tiếp tới batch: đơn giá giảm cho xử lý bất đồng bộ, còn ID do khách đặt nối từng kết quả về yêu cầu vì thứ tự trả về không phải khóa tương quan đáng tin.

#### Vì sao các phương án khác không phù hợp?

- **It provides a guaranteed I-hour latency SLA for enterprise tier accounts.**: It provides a guaranteed I-hour latency SLA for enterprise tier accounts. — Tài liệu không đưa bảo đảm một giờ cho enterprise trong lựa chọn; batch có cửa sổ xử lý dài hơn.
- **It is optimized to support interactive, real-time chatbot workflows at scale.**: It is optimized to support interactive, real-time chatbot workflows at scale. — Luồng chat tương tác cần phản hồi ngay; batch được thiết kế cho công việc có thể chờ kết quả.

**Tham khảo:**

- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**API, correlate asynchronous requests, SLA, real-time chatbot workflows[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q306 · pick 2 · — not answered

Which of the following statements accurately describe the functionality and benefits of using the . claude/rules/ directory for configuration? Choose 2 correct answers.

- ✅ **A.** It allows for organizing topic-specific rule files as a modular alternative to a monolithic CLAUDE .md file.
- **B.** It replaces the need for Model Context Protocol (MCP) servers when fetching dynamic API schemas from backend services.
- ✅ **C.** It supports YAML frontmatter paths fields containing glob patterns for targeted, conditional rule activation.
- **D.** Rules placed here automatically override personal user-level N/. claude/CLAUDE .md configurations globally across all projects.

**Answer:** A, C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** It allows for organizing topic-specific rule files as a modular alternative to a monolithic CLAUDE .md file.; It supports YAML frontmatter paths fields containing glob patterns for targeted, conditional rule activation.

Nội dung được khóa nguồn chọn: It allows for organizing topic-specific rule files as a modular alternative to a monolithic CLAUDE .md file.; It supports YAML frontmatter paths fields containing glob patterns for targeted, conditional rule activation.. Modular rules (quy tắc mô đun) tách quy ước theo chủ đề; paths trong YAML giới hạn kích hoạt theo glob phù hợp. Cách này giảm việc nạp chỉ dẫn không liên quan vào các tác vụ khác, không phải thay thế nguồn dữ liệu động.

#### Vì sao các phương án khác không phù hợp?

- **Rules placed here automatically override personal user-level N/. claude/CLAUDE .md configurations globally across all projects.**: Rules placed here automatically override personal user-level N/. claude/CLAUDE .md configurations globally across all projects. — Quy tắc của một dự án không trở thành ghi đè toàn cục cho mọi dự án; phạm vi và precedence phải xét riêng.
- **It replaces the need for Model Context Protocol (MCP) servers when fetching dynamic API schemas from backend services.**: It replaces the need for Model Context Protocol (MCP) servers when fetching dynamic API schemas from backend services. — Rules lưu chỉ dẫn, không cung cấp kết nối API động hay cơ chế gọi backend như MCP.

**Tham khảo:**

- [How Claude remembers your project](https://code.claude.com/docs/en/memory)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**CLAUDE, YAML, Model Context Protocol, MCP, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q307 · pick 2 · — not answered

Which of the following statements represent correct principles of multi-agent orchestration design? Choose 2 correct answers.

- ✅ **A.** The coordinator should route all inter-subagent communication to maintain observability and consistent error handling.
- **B.** Subagents should automatically inherit the coordinator's memory across invocations to save token costs.
- ✅ **C.** Parallel execution of subagents is achieved by emitting multiple Task tool calls in a single coordinator response.
- **D.** A flat architecture where all agents share a global state is generally preferred over a hub-and-spoke architecture.

**Answer:** A, C

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Parallel execution of subagents is achieved by emitting multiple Task tool calls in a single coordinator response.; The coordinator should route all inter-subagent communication to maintain observability and consistent error handling.

Các lời gọi độc lập cùng lượt cho phép thực thi đồng thời, còn hub-and-spoke cho coordinator điểm quan sát và hợp đồng lỗi thống nhất. Agent con không tự có lịch sử của coordinator; cần truyền rõ dữ kiện và thu kết quả qua luồng điều phối.

#### Vì sao các phương án khác không phù hợp?

- **A flat architecture where all agents share a global state is generally preferred over a hub-and-spoke architecture.**: Global state dùng chung có thể tạo coupling và khó truy nguyên, không mặc nhiên tốt hơn hub-and-spoke.
- **Subagents should automatically inherit the coordinator's memory across invocations to save token costs.**: Tự kế thừa mọi memory không phải contract mặc định và có thể lộ dữ liệu không cần thiết.

**Cần xem lại:** Tên Task là thuật ngữ theo nguồn; xác minh runtime có hỗ trợ song song và tên tool đúng với phiên bản.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**Parallel execution of subagents, all inter-subagent communication, hub-and-spoke architecture, memory across invocations[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q308 · pick 2 · — not answered

Which of the following strategies are explicitly recommended for designing multi-instance and multi-pass review architectures? Choose 2 correct answers.

- **A.** Having the same session review its newly generated code to preserve maximum architectural context.
- **B.** Forcing consensus across 3 monolithic runs to suppress false positives in large multi-file PRs.
- ✅ **C.** Splitting multi-file reviews into focused per-file passes for local issues plus a separate cross-file integration pass.
- ✅ **D.** Using an independent Claude instance to review generated code without the generator's reasoning context.

**Answer:** C, D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Using an independent Claude instance to review generated code without the generator's reasoning context.; Splitting multi-file reviews into focused per-file passes for local issues plus a separate cross-file integration pass.

Reviewer độc lập không thừa hưởng lý do bảo vệ implementation, còn chia lượt cục bộ giữ sự tập trung trên từng file. Lượt cross-file riêng nối các quan hệ tích hợp để không bỏ sót lỗi nằm giữa nhiều file.

#### Vì sao các phương án khác không phù hợp?

- **Having the same session review its newly generated code to preserve maximum architectural context.**: Giữ cùng session có thể duy trì thiên lệch xác nhận các quyết định vừa tạo.
- **Forcing consensus across 3 monolithic runs to suppress false positives in large multi-file PRs.**: Ba lượt monolithic vẫn phân tán chú ý và đồng thuận không chứng minh kết luận đúng.

**Tham khảo:**

- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**review, separate cross-file integration, PRs[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
---

## Q309 · pick 2 · — not answered

Which of the following strategies are highly recommended for integrating Claude into a robust test generation workflow? Choose 2 correct answers.

- **A.** Rely on aggregate test coverage metrics to determine if the generated tests are semantically correct.
- **B.** Execute tests automatically within a PreToolUse hook to prevent Claude from saving failing code.
- ✅ **C.** Share specific test failure outputs with Claude to guide progressive improvement of the implementation.
- ✅ **D.** Document testing standards, valuable test criteria, and available fixtures in the project-level CLAUDE .md.

**Answer:** C, D

<details><summary>Explanation</summary>

**Nội dung đáp án theo khóa nguồn:** Document testing standards, valuable test criteria, and available fixtures in the project-level CLAUDE .md.; Share specific test failure outputs with Claude to guide progressive improvement of the implementation.

CLAUDE.md đưa tiêu chuẩn và fixture vào ngữ cảnh dự án, còn failure output cho vòng sửa lỗi bằng bằng chứng thực tế. Kết hợp kỳ vọng trước khi sinh test và phản hồi sau chạy tạo vòng lặp chất lượng thay vì đánh giá chỉ bằng coverage.

#### Vì sao các phương án khác không phù hợp?

- **Rely on aggregate test coverage metrics to determine if the generated tests are semantically correct.**: Coverage tổng hợp chỉ nói mã được chạy, không chứng minh assertion kiểm tra đúng hành vi.
- **Execute tests automatically within a PreToolUse hook to prevent Claude from saving failing code.**: PreToolUse kiểm tra trước thay đổi nên test không tự chạy trên mã chưa lưu; cần chọn vòng chạy sau sửa hoặc cổng phù hợp.

**Tham khảo:**

- [How Claude remembers your project](https://code.claude.com/docs/en/memory)
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)  

 Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   

**Từ khóa**CLAUDE, aggregate test coverage, PreToolUse[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)

</details>
