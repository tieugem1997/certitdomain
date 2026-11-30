window.__PC_DECK_LAST__ = [
 {
  "no": 1,
  "id": 10774,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at Ironhaven Manufacturing. The company exposes maintenance manuals, parts inventory, and work-order tools to Claude agents through remote MCP servers used by plant engineering teams. Your team owns MCP deployment and authentication, tool catalog governance, agent identity, and the managed configuration that plant teams inherit. Changes must roll out to the fleet without breaking running integrations.\n\nA plant engineering team wants an agent that runs vendor diagnostic scripts and downloads public firmware notes. The workstation that hosts the agent can also reach the plant control network. You must let the agent execute scripts and fetch public web content while no executed script can reach the control network.\n\nWhich approach should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A system prompt rule that lists the control network hosts as forbidden destinations"
   },
   {
    "key": "B",
    "text": "A network monitor that logs outbound connections and alerts the team after each run"
   },
   {
    "key": "C",
    "text": "A review step where an engineer reads each script before the agent runs it"
   },
   {
    "key": "D",
    "text": "A sandboxed execution environment with filesystem limits and a network allowlist of approved hosts"
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- A sandboxed execution environment with filesystem limits and a network allowlist of approved hosts. Chạy vendor diagnostic scripts dưới quyền kiểm soát của sandbox, nơi giới hạn tệp có thể truy cập và áp dụng cùng quy tắc mạng cho cả script lẫn subprocesses. Chỉ cho phép các host công khai đã duyệt để agent tải firmware notes và chặn plant control network. \n\n#### Giải thích các phương án sai \n\n- **A network monitor that logs outbound connections and alerts the team after each run** — Network monitor ghi outbound connections rồi báo lại sau lần chạy. Đến lúc nhóm nhận cảnh báo, script có thể đã kết nối với plant control network.\n- **A system prompt rule that lists the control network hosts as forbidden destinations** — Quy tắc trong system prompt hướng dẫn model tránh các host bị cấm. Tiến trình chạy script vẫn có thể kết nối nếu hệ điều hành không chặn.\n- **A review step where an engineer reads each script before the agent runs it** — Kỹ sư có thể nhận ra hành vi đáng ngờ khi đọc script. Bước review không giới hạn quyền truy cập mạng của script hay các subprocesses trong lúc chúng chạy. \n\n#### Từ khóa\n\n- **network allowlist** — Danh sách đích mà tiến trình được phép kết nối. Quy tắc mạng của sandbox chặn các đích ngoài danh sách. \n\n#### Khuyến nghị \n\nTrước khi chạy vendor diagnostic scripts, xác minh từ trong sandbox rằng host công khai đã duyệt truy cập được còn plant control network bị chặn. Áp dụng quy tắc đó cho mọi lần chạy script và các subprocesses của chúng. \n\n#### Tài liệu tham khảo \n\n- [Making Claude Code safer with sandboxing](https://www.anthropic.com/research/claude-code-sandboxing)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Making Claude Code safer with sandboxing",
    "url": "https://www.anthropic.com/research/claude-code-sandboxing"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 27
 },
 {
  "no": 2,
  "id": 13301,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at Ironhaven Manufacturing. The company exposes maintenance manuals, parts inventory, and work-order tools to Claude agents through remote MCP servers used by plant engineering teams. Your team owns MCP deployment and authentication, tool catalog governance, agent identity, and the managed configuration that plant teams inherit. Changes must roll out to the fleet without breaking running integrations.\n\nA plant team runs its agents in a permission mode that skips every confirmation prompt, and its CLAUDE.md file forbids calls to `delete_work_order`. During a fleet audit you find one agent deleted 12 work orders after it read a misleading excerpt from a maintenance manual. The team asks you to make the prohibition hold in every permission mode.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Add a deny rule for the tool to the managed settings file that plant teams inherit."
   },
   {
    "key": "B",
    "text": "Add a deny rule for the tool in each project settings file and ask each team to keep it."
   },
   {
    "key": "C",
    "text": "Switch the fleet to plan mode and require engineer approval before any workspace command runs."
   },
   {
    "key": "D",
    "text": "Move the prohibition from CLAUDE.md into the agent system prompt and repeat it in each tool description."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Add a deny rule for the tool to the managed settings file that plant teams inherit.** Thêm định danh đầy đủ của MCP tool `delete_work_order` vào `permissions.deny` trong managed settings. Claude Code chặn tool call khớp quy tắc trước khi thực thi, kể cả trong `bypassPermissions`. Các nhóm nhà máy nhận cùng quy tắc qua cấu hình do tổ chức quản lý.\n\n#### Giải thích các phương án sai\n\n- **Switch the fleet to plan mode and require engineer approval before any workspace command runs.** Plan mode hạn chế thao tác trong các phiên dùng chế độ đó. Yêu cầu phê duyệt trên diện rộng ảnh hưởng cả các thao tác hợp lệ và chưa tạo lệnh cấm riêng cho `delete_work_order` trong mọi permission mode.\n- **Add a deny rule for the tool in each project settings file and ask each team to keep it.** Deny rule có thể chặn tool ở các project đã cấu hình. Việc áp dụng trên toàn bộ hệ thống vẫn phụ thuộc vào từng nhóm thêm và giữ quy tắc trong mọi project.\n- **Move the prohibition from CLAUDE.md into the agent system prompt and repeat it in each tool description.** System prompt và tool description có thể hướng dẫn mô hình tránh gọi tool. Nếu mô hình vẫn đề xuất lời gọi, các hướng dẫn đó không tạo quy tắc quyền để Claude Code chặn thực thi.\n\n#### Từ khóa\n\n- **Deny rule** là quy tắc quyền do Claude Code thực thi. Khi tool call khớp quy tắc, Claude Code chặn lời gọi trong mọi permission mode.\n- **Managed settings** là cấu hình do tổ chức triển khai để áp dụng cùng quy tắc cho các nhóm thuộc phạm vi quản lý.\n\n#### Khuyến nghị\n\nXác nhận quy tắc đã được nạp từ managed settings. Trong môi trường thử nghiệm, kiểm tra `delete_work_order` bị chặn khi dùng `bypassPermissions` và các MCP tool được phép vẫn hoạt động.\n\n#### Tài liệu tham khảo\n\n- [Configure permissions](https://code.claude.com/docs/en/permissions#manage-permissions)\n- [Choose a permission mode](https://code.claude.com/docs/en/permission-modes)\n- [Settings files and precedence](https://code.claude.com/docs/en/settings)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Configure permissions",
    "url": "https://code.claude.com/docs/en/permissions#manage-permissions"
   },
   {
    "title": "Choose a permission mode",
    "url": "https://code.claude.com/docs/en/permission-modes"
   },
   {
    "title": "Settings files and precedence",
    "url": "https://code.claude.com/docs/en/settings"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 114
 },
 {
  "no": 3,
  "id": 13305,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at Ironhaven Manufacturing. The company exposes maintenance manuals, parts inventory, and work-order tools to Claude agents through remote MCP servers used by plant engineering teams. Your team owns MCP deployment and authentication, tool catalog governance, agent identity, and the managed configuration that plant teams inherit. Changes must roll out to the fleet without breaking running integrations. \n\nA plant team submits a federation rule for review before its agent rollout. The rule matches every subject from the company identity provider, targets a service account with the organization admin role, and sets a 12-hour token lifetime. The team argues that one broad rule avoids future changes as agents join the fleet. \n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Split the rule into one rule for each plant while keeping the admin service account target"
   },
   {
    "key": "B",
    "text": "Approve the rule but require the team to rotate the service account every quarter"
   },
   {
    "key": "C",
    "text": "Keep the broad subject match but bind the admin service account to a dedicated workspace"
   },
   {
    "key": "D",
    "text": "Match one subject for each agent workload, target a workspace-bound developer service account, and shorten the token lifetime"
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Match one subject for each agent workload, target a workspace-bound developer service account, and shorten the token lifetime**\n- Khớp chính xác claim `sub` của từng workload để chỉ danh tính đã được phê duyệt mới có thể đổi token. Dùng service account có vai trò `developer` trong workspace cần thiết và cấu hình OAuth scope tối thiểu. Thời hạn ngắn hơn làm giảm khoảng thời gian một token bị lộ còn sử dụng được.\n\n#### Giải thích các phương án sai\n\n- **Split the rule into one rule for each plant while keeping the admin service account target** — Chia rule theo nhà máy có thể thu hẹp nhóm danh tính đủ điều kiện, nhưng vẫn dùng tài khoản có vai trò admin và giữ nguyên thời hạn token 12 giờ.\n- **Keep the broad subject match but bind the admin service account to a dedicated workspace** — Workspace riêng có thể giới hạn phạm vi của token được cấp cho workspace đó. Điều kiện khớp rộng vẫn cho phép mọi subject từ nhà cung cấp danh tính đổi token, và tài khoản đích vẫn có vai trò admin.\n- **Approve the rule but require the team to rotate the service account every quarter** — Luân chuyển tài khoản định kỳ không thay đổi điều kiện khớp subject, vai trò đích hay thời hạn 12 giờ của token mới được cấp.\n\n#### Khái niệm chính\n\nTrong **Workload Identity Federation**, federation rule xác định danh tính nào đủ điều kiện đổi token, service account đích, OAuth scope và thời hạn token. Vai trò `admin` của service account cho phép rule cấp `org:admin`, còn quyền thực tế của token phụ thuộc vào scope được cấu hình trên rule.\n\n#### Khuyến nghị\n\nDùng điều kiện khớp chính xác `sub` cho từng workload, cấp quyền tối thiểu trong workspace cần thiết và chọn thời hạn token ngắn phù hợp với cơ chế tự làm mới. Trước khi triển khai, kiểm tra cả trường hợp subject hợp lệ đổi token thành công và subject khác bị từ chối.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Workload Identity Federation: Federation rules](https://platform.claude.com/docs/en/manage-claude/workload-identity-federation#federation-rules)\n- [Anthropic — Create a service account](https://platform.claude.com/docs/en/api/organization/service_accounts/create)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**workspace-bound developer service, admin service account, service account every, federation rule[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Workload Identity Federation: Federation rules",
    "url": "https://platform.claude.com/docs/en/manage-claude/workload-identity-federation#federation-rules"
   },
   {
    "title": "Anthropic — Create a service account",
    "url": "https://platform.claude.com/docs/en/api/organization/service_accounts/create"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 118
 },
 {
  "no": 4,
  "id": 10775,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at Ironhaven Manufacturing. The company exposes maintenance manuals, parts inventory, and work-order tools to Claude agents through remote MCP servers used by plant engineering teams. Your team owns MCP deployment and authentication, tool catalog governance, agent identity, and the managed configuration that plant teams inherit. Changes must roll out to the fleet without breaking running integrations.\n\nA shared circuit breaker fronts the plant agents' model calls. It opens when unsuccessful responses in a rolling window cross a threshold. One team ships a prompt template that receives stop_reason refusal on most of its requests. The breaker opens, and every other team's agents lose model access.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Count only rate limit, overload, and server errors toward the breaker, and handle refusals in each request path"
   },
   {
    "key": "B",
    "text": "Give each plant team a separate circuit breaker in front of the shared endpoint"
   },
   {
    "key": "C",
    "text": "Raise the breaker threshold until refusal-heavy workloads no longer trip it"
   },
   {
    "key": "D",
    "text": "Open the breaker for refusals only after a retry of the refused request also fails"
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Count only rate limit, overload, and server errors toward the breaker, and handle refusals in each request path. Trong phản hồi Messages API không streaming, classifier refusal đi cùng HTTP 200 và stop_reason \"refusal\". Xử lý riêng từng refusal để một prompt template thường bị từ chối không chặn các nhóm khác. Shared circuit breaker chỉ đếm rate limit, overload và server errors trong phạm vi tài nguyên dùng chung. Nếu rate limit chỉ ảnh hưởng đến một nhóm, xử lý trong phạm vi nhóm đó. \n\n#### Giải thích các phương án sai \n\n- **Raise the breaker threshold until refusal-heavy workloads no longer trip it** — Tăng threshold khiến circuit breaker cần nhiều lỗi hơn mới mở. Nếu refusal vẫn bị tính như lỗi vận hành chung, circuit breaker vẫn có thể chặn các nhóm khác và có thể phản ứng chậm hơn khi endpoint thật sự quá tải.\n- **Open the breaker for refusals only after a retry of the refused request also fails** — Retry thêm một lần gọi trước khi tính lỗi. Nếu request lại nhận refusal, mở circuit breaker vẫn chặn các nhóm khác vì kết quả của riêng request đó.\n- **Give each plant team a separate circuit breaker in front of the shared endpoint** — Circuit breaker riêng giúp giới hạn ảnh hưởng trong từng nhóm. Nhóm dùng prompt template thường bị từ chối vẫn có thể mất quyền gọi model nếu refusal tiếp tục bị tính như lỗi vận hành. \n\n#### Từ khóa\n\n- **circuit breaker** — Tạm chặn các cuộc gọi khi số lỗi được tính vượt threshold trong khoảng theo dõi. Loại lỗi đưa vào bộ đếm quyết định tình huống nào có thể làm nó mở.\n- **stop_reason \"refusal\"** — Trường cho biết Claude đã từ chối xử lý request. Với phản hồi đồng bộ, nó có thể đi kèm HTTP 200. \n\n#### Khuyến nghị \n\nPhân loại từng phản hồi trước khi cập nhật shared circuit breaker. Theo dõi stop_reason \"refusal\" theo prompt template và chỉ đưa các lỗi vận hành thuộc phạm vi dùng chung vào bộ đếm chung. \n\n#### Tài liệu tham khảo \n\n- [Refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback)\n- [Claude API errors](https://platform.claude.com/docs/en/api/errors#http-errors)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Refusals and fallback",
    "url": "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"
   },
   {
    "title": "Claude API errors",
    "url": "https://platform.claude.com/docs/en/api/errors#http-errors"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 28
 },
 {
  "no": 5,
  "id": 10777,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at Ironhaven Manufacturing. The company exposes maintenance manuals, parts inventory, and work-order tools to Claude agents through remote MCP servers used by plant engineering teams. Your team owns MCP deployment and authentication, tool catalog governance, agent identity, and the managed configuration that plant teams inherit. Changes must roll out to the fleet without breaking running integrations.\n\nA tampered maintenance manual made a plant agent call the close_work_order tool on 14 open orders during a documentation lookup session. The managed configuration grants every plant tool to every session. Plant teams must keep both lookup and work-order workflows in service.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Remove the tampered manual from the manual library and rescan the remaining manuals to keep all workflows in service."
   },
   {
    "key": "B",
    "text": "Remove the close_work_order tool from the catalog until the manual corpus passes a rescan."
   },
   {
    "key": "C",
    "text": "Add a managed system prompt line that requires confirmation before destructive tool calls."
   },
   {
    "key": "D",
    "text": "Scope the managed configuration to grant read-only tools to lookup sessions and write tools to work-order sessions."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Giới hạn managed configuration để lookup sessions chỉ có read-only tools và work-order sessions được cấp write tools cần thiết. Khi lookup session không được cấp close_work_order, nội dung trong maintenance manual không thể dùng phiên đó để đóng work orders qua tool này. Work-order workflow vẫn có công cụ cần thiết để hoạt động. \n\n#### Giải thích các phương án sai \n\n- **Remove the tampered manual from the manual library and rescan the remaining manuals to keep all workflows in service.** — Gỡ manual đã bị sửa và quét lại thư viện giúp xử lý nội dung đã phát hiện. Lookup sessions vẫn có quyền gọi write tools nếu gặp nội dung không đáng tin khác.\n- **Remove the close_work_order tool from the catalog until the manual corpus passes a rescan.** — Gỡ close_work_order khỏi catalog ngăn cả lookup sessions và work-order sessions sử dụng tool đó. Work-order workflow mất chức năng đóng lệnh trong thời gian quét lại.\n- **Add a managed system prompt line that requires confirmation before destructive tool calls.** — Một chỉ dẫn trong managed system prompt có thể yêu cầu model hỏi xác nhận. Chỉ dẫn đó vẫn để destructive tools khả dụng trong lookup sessions và không thiết lập bước phê duyệt được hệ thống thực thi. \n\n#### Từ khóa\n\n- **read-only tools** — Các tool đọc dữ liệu mà không cập nhật trạng thái, chẳng hạn tool tra cứu maintenance manual.\n- **allowlist** — Danh sách các tool được bật rõ ràng cho một workflow. Các tool còn lại bị tắt khi mặc định là không cấp quyền. \n\n#### Khuyến nghị \n\nTrước khi áp dụng managed configuration cho toàn fleet, thử một lookup session chỉ có công cụ đọc và một work-order session có write tools cần thiết. Kiểm tra rằng close_work_order chỉ khả dụng trong work-order session được cấp quyền. \n\n#### Tài liệu tham khảo \n\n- [MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector#allowlist-enable-only-specific-tools)\n- [Secure your Managed Agents deployment](https://platform.claude.com/docs/en/managed-agents/secure-deployment#keep-untrusted-input-away-from-powerful-tools)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "MCP connector",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/mcp-connector#allowlist-enable-only-specific-tools"
   },
   {
    "title": "Secure your Managed Agents deployment",
    "url": "https://platform.claude.com/docs/en/managed-agents/secure-deployment#keep-untrusted-input-away-from-powerful-tools"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 30
 },
 {
  "no": 6,
  "id": 13303,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at Ironhaven Manufacturing. The company exposes maintenance manuals, parts inventory, and work-order tools to Claude agents through remote MCP servers used by plant engineering teams. Your team owns MCP deployment and authentication, tool catalog governance, agent identity, and the managed configuration that plant teams inherit. Changes must roll out to the fleet without breaking running integrations. \n\nA vendor proposes a Model Context Protocol (MCP) server that accepts each caller's access token and forwards it unchanged to the downstream work-order API. Your security review finds that a compromise of this server exposes every forwarded token for replay with the caller's full permissions. \n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Accept the design and add transport encryption between the server and the downstream API."
   },
   {
    "key": "B",
    "text": "Require the server to accept only tokens issued for it and to reach the API through token exchange."
   },
   {
    "key": "C",
    "text": "Accept the design and shorten the lifetime of forwarded tokens to one hour."
   },
   {
    "key": "D",
    "text": "Replace caller tokens with one shared service account that carries the union of caller permissions."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Require the server to accept only tokens issued for it and to reach the API through token exchange.** MCP server xác minh token đầu vào được cấp cho chính nó. Khi cần gọi work-order API, server dùng token exchange để lấy token mới dành cho API đó, với scope vừa đủ cho thao tác mà người gọi được phép thực hiện. Cách này loại bỏ token passthrough và giới hạn quyền đi kèm token dùng ở API đích.\n\n#### Giải thích các phương án sai\n\n- **Accept the design and shorten the lifetime of forwarded tokens to one hour.** Thời hạn ngắn hơn thu hẹp khoảng thời gian token bị lộ có thể được dùng lại. Trong thời gian còn hiệu lực, token được chuyển tiếp vẫn mang toàn bộ quyền của người gọi.\n- **Accept the design and add transport encryption between the server and the downstream API.** Transport encryption bảo vệ token trên đường truyền. Nếu MCP server bị xâm nhập, token mà server nhận và chuyển tiếp vẫn có thể bị lộ.\n- **Replace caller tokens with one shared service account that carries the union of caller permissions.** Shared service account giúp ngừng chuyển tiếp token gốc của từng người gọi. Tuy nhiên, tài khoản mang quyền tổng hợp của mọi người có thể thực hiện thao tác vượt quyền của một người gọi cụ thể.\n\n#### Từ khóa\n\n- **Audience** xác định dịch vụ đích được phép nhận token. **Scope** xác định các quyền mà token mang tại dịch vụ đó.\n- **Token exchange** là việc yêu cầu authorization server cấp token mới cho dịch vụ đích theo chính sách cấp quyền.\n\n#### Khuyến nghị\n\nKiểm thử hai điều kiện trước khi triển khai. MCP server phải từ chối token được cấp riêng cho work-order API, và work-order API phải từ chối token được cấp riêng cho MCP server. Sau đó, xác nhận token nhận qua token exchange chỉ có scope cần thiết cho thao tác đã được cấp quyền.\n\n#### Tài liệu tham khảo\n\n- [Security Best Practices](https://modelcontextprotocol.io/docs/2025-11-25/tutorials/security/security_best_practices#token-passthrough)\n- [RFC 8693: OAuth 2.0 Token Exchange](https://www.rfc-editor.org/rfc/rfc8693.html#section-2.1)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Security Best Practices",
    "url": "https://modelcontextprotocol.io/docs/2025-11-25/tutorials/security/security_best_practices#token-passthrough"
   },
   {
    "title": "RFC 8693: OAuth 2.0 Token Exchange",
    "url": "https://www.rfc-editor.org/rfc/rfc8693.html#section-2.1"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 116
 },
 {
  "no": 7,
  "id": 10776,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at Ironhaven Manufacturing. The company exposes maintenance manuals, parts inventory, and work-order tools to Claude agents through remote MCP servers used by plant engineering teams. Your team owns MCP deployment and authentication, tool catalog governance, agent identity, and the managed configuration that plant teams inherit. Changes must roll out to the fleet without breaking running integrations.\n\nAfter the fleet migration to workload identity federation, you archive the federation rule for a decommissioned conveyor-monitoring agent. The agent continues to make successful Claude API calls for eight more minutes and then starts to receive authentication errors. Nothing on the agent host changed during those minutes.\n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "An access token issued before the archive that stayed valid until its lifetime ended"
   },
   {
    "key": "B",
    "text": "A leftover static API key on the host that outranked the federation credentials"
   },
   {
    "key": "C",
    "text": "A local token renewal in the SDK that never contacted the exchange endpoint"
   },
   {
    "key": "D",
    "text": "Identity provider tokens that the issuer kept signing against the archived rule"
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- An access token issued before the archive that stayed valid until its lifetime ended là nguyên nhân có khả năng nhất. Archive federation rule chặn token exchange qua rule đó ngay, còn Anthropic access token đã cấp vẫn dùng được đến lúc hết hạn. Điều đó giải thích vì sao agent gọi Claude API thành công thêm tám phút rồi gặp authentication errors khi token hết hạn và không lấy được token thay thế qua rule đã archive. \n\n#### Giải thích các phương án sai \n\n- **Identity provider tokens that the issuer kept signing against the archived rule** — Identity provider có thể tiếp tục ký identity tokens của chính nó. Do federation rule ở phía Anthropic đã bị archive, các token đó không đổi được thành Anthropic access token mới qua rule này.\n- **A leftover static API key on the host that outranked the federation credentials** — SDK có thể ưu tiên một static API key nếu cấu hình có key đó. Tuy nhiên, nếu agent đang dùng key hợp lệ thì archive federation rule không giải thích được vì sao Claude API calls bắt đầu lỗi sau tám phút. Thời điểm đó phù hợp hơn với việc access token đã cấp hết hạn.\n- **A local token renewal in the SDK that never contacted the exchange endpoint** — SDK có thể dùng lại token còn hạn. Khi cần token mới, Anthropic phải cấp qua exchange endpoint, nên local token renewal không thể kéo dài thời hạn token cũ. \n\n#### Từ khóa\n\n- **token exchange** — Agent gửi thông tin xác thực do identity provider ký để Anthropic kiểm tra federation rule rồi cấp access token có thời hạn ngắn.\n- **access token** — Thông tin xác thực agent dùng để gọi Claude API. Token đã cấp có thời điểm hết hạn riêng, kể cả khi federation rule dùng để đổi token đã bị archive. \n\n#### Khuyến nghị \n\nKhi ngừng một agent dùng Workload Identity Federation, kiểm tra riêng hai mốc. Xác nhận token exchange qua federation rule đã archive bị chặn ngay, rồi đối chiếu thời điểm access token cũ hết hạn với lần đầu gặp authentication errors. \n\n#### Tài liệu tham khảo \n\n- [Archive Federation Rule](https://platform.claude.com/docs/en/api/http/organization/federation/rules/archive)\n- [Workload Identity Federation](https://platform.claude.com/docs/en/manage-claude/workload-identity-federation)\n- [Workload Identity Federation](https://platform.claude.com/docs/en/manage-claude/workload-identity-federation#credential-precedence)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Archive Federation Rule",
    "url": "https://platform.claude.com/docs/en/api/http/organization/federation/rules/archive"
   },
   {
    "title": "Workload Identity Federation",
    "url": "https://platform.claude.com/docs/en/manage-claude/workload-identity-federation"
   },
   {
    "title": "Workload Identity Federation",
    "url": "https://platform.claude.com/docs/en/manage-claude/workload-identity-federation#credential-precedence"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 29
 },
 {
  "no": 8,
  "id": 13304,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at Ironhaven Manufacturing. The company exposes maintenance manuals, parts inventory, and work-order tools to Claude agents through remote MCP servers used by plant engineering teams. Your team owns MCP deployment and authentication, tool catalog governance, agent identity, and the managed configuration that plant teams inherit. Changes must roll out to the fleet without breaking running integrations. \n\nAs part of the stateless migration you review the fleet's authentication code. The old code validated an agent's access token once, during the initialization handshake, and trusted every later request on that connection. The new transport has no handshake, and any replica answers any request from any agent. \n\nWhich authentication design should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A session token issued after the first authenticated request and honored by every replica."
   },
   {
    "key": "B",
    "text": "Token validation only on requests that invoke tools that modify work orders."
   },
   {
    "key": "C",
    "text": "An allowlist of plant network addresses checked at the gateway in place of tokens."
   },
   {
    "key": "D",
    "text": "Token validation on every request, with the credential carried in the request itself."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Token validation on every request, with the credential carried in the request itself.** Agent gửi access token trong header `Authorization: Bearer` của mỗi HTTP request. Replica nhận request kiểm tra token còn hiệu lực, được cấp cho đúng MCP server và có đủ quyền cho thao tác được yêu cầu. Nhờ vậy, bất kỳ replica nào cũng có thể xử lý request mà không cần thông tin từ initialization handshake trước đó.\n\n#### Giải thích các phương án sai\n\n- **An allowlist of plant network addresses checked at the gateway in place of tokens.** Allowlist giới hạn mạng nào có thể kết nối. Nhiều agent có thể dùng chung một địa chỉ mạng, nên địa chỉ nguồn không đủ để xác thực agent hoặc xác định quyền của request.\n- **A session token issued after the first authenticated request and honored by every replica.** Session token có thể dùng để liên kết các request thuộc cùng một phiên. Nếu server dùng nó thay cho việc kiểm tra access token ở mỗi request, server sẽ bỏ qua yêu cầu xác thực theo từng request của MCP. Một token tự chứa chỉ giải quyết bài toán này khi nó là access token hợp lệ và được kiểm tra mỗi lần.\n- **Token validation only on requests that invoke tools that modify work orders.** Kiểm tra token ở các thao tác ghi giúp bảo vệ work orders. Các thao tác đọc vẫn có thể truy cập tài liệu bảo trì hoặc dữ liệu tồn kho nội bộ, và MCP yêu cầu gửi thông tin xác thực trên mọi HTTP request đến server được bảo vệ.\n\n#### Từ khóa\n\n- **Stateless transport** cho phép bất kỳ replica nào xử lý request dựa trên thông tin đi kèm request đó.\n- **Audience** xác định MCP server mà token được cấp để truy cập. **Scope** xác định những thao tác token cho phép.\n\n#### Khuyến nghị\n\nGửi liên tiếp các request qua nhiều replica để xác nhận chúng áp dụng cùng quy tắc. Kiểm tra request thiếu token, token hết hạn hoặc sai audience bị từ chối với `401`, còn token hợp lệ nhưng thiếu quyền bị từ chối với `403`.\n\n#### Tài liệu tham khảo\n\n- [Authorization — Model Context Protocol](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization#access-token-usage)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Authorization — Model Context Protocol",
    "url": "https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization#access-token-usage"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 117
 },
 {
  "no": 9,
  "id": 13306,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at Ironhaven Manufacturing. The company exposes maintenance manuals, parts inventory, and work-order tools to Claude agents through remote MCP servers used by plant engineering teams. Your team owns MCP deployment and authentication, tool catalog governance, agent identity, and the managed configuration that plant teams inherit. Changes must roll out to the fleet without breaking running integrations. \n\nDuring a provider overload, the request log shows up to nine model API calls behind a single turn of a plant maintenance agent. The agents call the model through the official SDK with its default retry settings. The shared agent harness also wraps every SDK call in its own loop that makes up to three attempts with exponential backoff. The extra calls keep arriving while the API returns HTTP 529 overloaded_error responses. \n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Cut the harness loop to two attempts and keep the default SDK retry settings unchanged."
   },
   {
    "key": "B",
    "text": "Keep retries in a single layer, either the SDK or the harness loop, and turn off the other."
   },
   {
    "key": "C",
    "text": "Add random jitter to the harness loop so retries from different agents spread out in time."
   },
   {
    "key": "D",
    "text": "Fail over to a secondary model once the harness loop has used up all three attempts."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Keep retries in a single layer, either the SDK or the harness loop, and turn off the other.**\n- Mỗi lần harness gọi SDK, SDK có thể gửi yêu cầu ban đầu và thử lại thêm hai lần. Ba lần gọi SDK vì thế có thể tạo ra chín yêu cầu HTTP. Giao retry cho một lớp duy nhất giúp áp dụng một giới hạn chung cho mỗi lần gọi mô hình.\n\n#### Giải thích các phương án sai\n\n- **Add random jitter to the harness loop so retries from different agents spread out in time.** — Jitter giúp các agent tránh gửi lại cùng lúc, nhưng mỗi yêu cầu vẫn có thể tạo ra tối đa chín lần gửi khi cả hai lớp đều retry.\n- **Cut the harness loop to two attempts and keep the default SDK retry settings unchanged.** — Giới hạn mới giảm số lần gửi tối đa xuống 2 × 3 = 6, nhưng hai lớp retry vẫn nhân số lần gửi.\n- **Fail over to a secondary model once the harness loop has used up all three attempts.** — Chuyển sang mô hình dự phòng ở thời điểm đó vẫn có thể để chín yêu cầu đến mô hình chính trong lúc API đang quá tải.\n\n#### Khái niệm chính\n\n**Retry amplification** xảy ra khi mỗi lần thử ở lớp ngoài kích hoạt lại toàn bộ chu kỳ retry ở lớp trong. HTTP 529 (`overloaded_error`) báo API đang quá tải tạm thời. Exponential backoff điều chỉnh thời gian chờ giữa các lần thử, còn giới hạn retry kiểm soát tổng số lần gửi.\n\n#### Khuyến nghị\n\nNếu chính sách mặc định của SDK đáp ứng yêu cầu, bỏ retry ở harness. Nếu harness cần quản lý chính sách retry chung, tắt retry của SDK, đặt giới hạn số lần thử và tuân theo các header `x-should-retry` và `retry-after` khi có.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Claude API errors and retries](https://platform.claude.com/docs/en/api/errors#retries)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**SDK, HTTP, different agents spread, secondary model once, API, HTTP 529[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Claude API errors and retries",
    "url": "https://platform.claude.com/docs/en/api/errors#retries"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 119
 },
 {
  "no": 10,
  "id": 13302,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at Ironhaven Manufacturing. The company exposes maintenance manuals, parts inventory, and work-order tools to Claude agents through remote MCP servers used by plant engineering teams. Your team owns MCP deployment and authentication, tool catalog governance, agent identity, and the managed configuration that plant teams inherit. \n\nChanges must roll out to the fleet without breaking running integrations. Plant agents at Ironhaven Manufacturing call the model provider directly, and every plant machine stores a long-lived provider key. You need to meet the following requirements: \n\n- Rotate provider credentials without a change on any plant machine.\n- Attribute model spend to each plant team.\n- Keep agents working during a regional provider outage.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Enable OpenTelemetry export on every agent and build a spend report for each plant team from the metrics."
   },
   {
    "key": "B",
    "text": "Push rotated provider keys to every plant machine on a schedule through device management and log each key by team."
   },
   {
    "key": "C",
    "text": "Route agent traffic through a central gateway that holds the credentials, attributes spend by team, and fails over across regions."
   },
   {
    "key": "D",
    "text": "Add a corporate HTTPS proxy that inspects model traffic and records a team tag on each request's metadata."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Route agent traffic through a central gateway that holds the credentials, attributes spend by team, and fails over across regions.** Các agent xác thực với central gateway bằng danh tính nội bộ. Gateway giữ provider credentials ở phía máy chủ, ghi lượng sử dụng theo nhóm đã xác thực và định tuyến yêu cầu đến một vùng khỏe mạnh khi vùng chính gặp sự cố. Sau lần chuyển đổi ban đầu, việc xoay vòng provider credentials chỉ cần thực hiện ở gateway.\n\n#### Giải thích các phương án sai\n\n- **Push rotated provider keys to every plant machine on a schedule through device management and log each key by team.** Device management có thể tự động phân phối khóa và giúp quy chi phí theo nhóm. Mỗi lần xoay vòng vẫn cập nhật khóa trên từng máy, và phương án này thiếu cơ chế chuyển vùng khi nhà cung cấp gặp sự cố.\n- **Enable OpenTelemetry export on every agent and build a spend report for each plant team from the metrics.** OpenTelemetry export có thể cung cấp dữ liệu để lập báo cáo chi phí theo nhóm. Các agent vẫn gọi trực tiếp nhà cung cấp, nên việc xuất telemetry không giải quyết xoay vòng khóa tập trung hoặc chuyển vùng dự phòng.\n- **Add a corporate HTTPS proxy that inspects model traffic and records a team tag on each request's metadata.** Team tag giúp phân nhóm bản ghi để báo cáo. Proxy như mô tả chỉ quan sát lưu lượng và gắn metadata. Nó chưa quản lý provider credentials hoặc định tuyến yêu cầu sang vùng dự phòng.\n\n#### Từ khóa\n\n- **Central gateway** là điểm truy cập chung mà các agent gọi. Gateway xác thực agent, gọi nhà cung cấp bằng provider credentials được quản lý tập trung và ghi lượng sử dụng theo nhóm.\n- **Cross-region failover** chuyển yêu cầu sang model endpoint tương thích ở vùng khác khi vùng chính không phục vụ được.\n\n#### Khuyến nghị\n\nChuyển từng nhóm sang gateway và kiểm tra báo cáo chi phí theo danh tính đã xác thực. Trước khi mở rộng, thử xoay vòng provider credentials tại gateway và mô phỏng sự cố vùng chính để xác nhận các agent tiếp tục xử lý qua vùng dự phòng mà không cần đổi cấu hình máy.\n\n#### Tài liệu tham khảo\n\n- [Other LLM gateways](https://code.claude.com/docs/en/llm-gateway#what-a-gateway-provides)\n- [Usage and Cost Analytics API](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Other LLM gateways",
    "url": "https://code.claude.com/docs/en/llm-gateway#what-a-gateway-provides"
   },
   {
    "title": "Usage and Cost Analytics API",
    "url": "https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 115
 },
 {
  "no": 11,
  "id": 10772,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at Ironhaven Manufacturing. The company exposes maintenance manuals, parts inventory, and work-order tools to Claude agents through remote MCP servers used by plant engineering teams. Your team owns MCP deployment and authentication, tool catalog governance, agent identity, and the managed configuration that plant teams inherit. Changes must roll out to the fleet without breaking running integrations.\n\nPlant teams ask you to add human approval to the work-order tool catalog. The catalog exposes read_inventory, update_work_order_notes, dispatch_field_crew, and purge_completed_orders. Note edits keep full version history, and dispatch sends a crew to a site immediately. Purged orders cannot be restored. Engineers already complain about confirmation fatigue.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Approval gates on the dispatch and purge tools, with note edits logged for later review"
   },
   {
    "key": "B",
    "text": "An approval gate on the purge tool only, with dispatch reviewed in a weekly audit"
   },
   {
    "key": "C",
    "text": "Approval gates on every tool that writes data"
   },
   {
    "key": "D",
    "text": "Approval gates on all four tools in the catalog"
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Approval gates on the dispatch and purge tools, with note edits logged for later review. dispatch_field_crew điều đội đến hiện trường ngay, còn purge_completed_orders xóa work orders đã hoàn tất vĩnh viễn. Dừng hai tool này để duyệt trước. Với update_work_order_notes, ghi log để xem lại và dùng version history để khôi phục khi cần, nhờ đó kỹ sư bớt phải xác nhận. \n\n#### Giải thích các phương án sai \n\n- **An approval gate on the purge tool only, with dispatch reviewed in a weekly audit** — Đặt approval gate chỉ cho purge_completed_orders có thể chặn việc xóa khi chưa được duyệt. Weekly audit xem lại dispatch_field_crew sau khi đội đã được điều đi, nên không thể chặn một lần điều đội nhầm.\n- **Approval gates on every tool that writes data** — Duyệt mọi thao tác ghi giúp kiểm soát cả điều đội và xóa đơn. Kỹ sư cũng phải xác nhận mỗi lần gọi update_work_order_notes dù version history đã cho phép khôi phục note edits.\n- **Approval gates on all four tools in the catalog** — Đặt approval gates cho cả bốn tools buộc người dùng xác nhận mọi lần gọi, kể cả read_inventory chỉ tra cứu tồn kho và update_work_order_notes đã có version history. \n\n#### Từ khóa\n\n- **approval gate** — Điểm dừng trước khi tool chạy để người có thẩm quyền quyết định có cho phép thao tác hay không. \n\n#### Khuyến nghị \n\nTrong Claude Managed Agents, dùng always_ask cho từng MCP tool có tác động tức thì ở hiện trường hoặc xóa dữ liệu không thể khôi phục. Ghi log cho note edits đã có version history để nhóm xem lại khi cần. \n\n#### Tài liệu tham khảo \n\n- [Permission policies](https://platform.claude.com/docs/en/managed-agents/permission-policies)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Permission policies",
    "url": "https://platform.claude.com/docs/en/managed-agents/permission-policies"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 26
 },
 {
  "no": 12,
  "id": 13287,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nA three-day shipment job restarted twice during a rollout, and its activity appears in the trace backend as three unrelated traces. The model upgrade scheduled for next month will restart every live job at least once.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Match the traces afterward by job name and timestamp in the trace backend query layer."
   },
   {
    "key": "B",
    "text": "Keep a single span open from job start to job completion across every restart."
   },
   {
    "key": "C",
    "text": "Persist a job-scoped correlation identifier in checkpointed state and record it on every span."
   },
   {
    "key": "D",
    "text": "Postpone restarts until running jobs finish and schedule the upgrade around the job queue."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Persist a job-scoped correlation identifier in checkpointed state and record it on every span.** Tạo một mã duy nhất khi shipment job bắt đầu và lưu mã đó cùng tiến độ trong checkpointed state. Sau mỗi lần khởi động lại, đọc lại mã từ checkpoint và gắn nó vào mọi span của supervisor và worker. Nhờ vậy, dù mỗi lần chạy có trace ID khác nhau, kỹ sư vẫn tìm được toàn bộ hoạt động của job bằng một truy vấn.\n\n#### Giải thích các phương án sai\n\n- **Postpone restarts until running jobs finish and schedule the upgrade around the job queue.** Điều chỉnh lịch có thể giảm số lần khởi động lại theo kế hoạch. Cách này vẫn để lại các trace rời rạc nếu job phải khởi động lại, trong khi đợt nâng cấp tới sẽ khởi động lại mọi job đang chạy.\n- **Match the traces afterward by job name and timestamp in the trace backend query layer.** Job name và timestamp có thể thu hẹp phạm vi tìm kiếm. Nếu nhiều job cùng tên chạy đồng thời, các dấu thời gian có thể chồng lấn và dẫn đến ghép nhầm trace.\n- **Keep a single span open from job start to job completion across every restart.** Một span kéo dài có thể biểu diễn thời lượng của job nếu tiến trình chạy liên tục. Việc giữ span mở không tự lưu trạng thái của span qua restart, nên tiến trình mới thiếu dữ liệu cần thiết để tiếp tục ghi vào span đó.\n\n#### Từ khóa\n\n- **Job-scoped correlation identifier** là mã ổn định của một job. Gắn mã này làm span attribute cho phép tìm các span của cùng một job dù chúng thuộc nhiều trace.\n- **Checkpointed state** là dữ liệu được lưu để tiến trình có thể tiếp tục sau khi khởi động lại. Lưu mã job cùng tiến độ giúp các lần chạy sau tiếp tục dùng đúng mã.\n\n#### Khuyến nghị\n\nTrước đợt nâng cấp, thử khởi động lại một job mẫu hai lần rồi truy vấn theo mã job. Xác nhận kết quả chứa các span của supervisor và worker từ cả ba lần chạy.\n\n#### Tài liệu tham khảo\n\n- [Traces](https://opentelemetry.io/docs/concepts/signals/traces/)\n- [Tracing API](https://opentelemetry.io/docs/specs/otel/trace/api/)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Traces",
    "url": "https://opentelemetry.io/docs/concepts/signals/traces/"
   },
   {
    "title": "Tracing API",
    "url": "https://opentelemetry.io/docs/specs/otel/trace/api/"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 100
 },
 {
  "no": 13,
  "id": 10794,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nCache reads on the supervisor planning calls drop to zero at unpredictable moments, and cost spikes follow each episode. The prompt assembles from static templates, tool definitions, and a customs context block, and the compliance standard bars storing assembled prompt text. The team cannot tell which segment differs between a cache hit and the following miss.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Record a content hash of each prompt segment on every request and compare a hit against the following miss."
   },
   {
    "key": "B",
    "text": "Log the full assembled prompt on every request and diff the stored texts after each episode."
   },
   {
    "key": "C",
    "text": "Alert when `cache_read_input_tokens` falls to zero and treat every alert as a rollback signal."
   },
   {
    "key": "D",
    "text": "Move the cache breakpoint to the end of the static templates and exclude the later segments."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- So sánh hash theo vị trí của từng đoạn prompt giữa một lần cache hit và lần miss tiếp theo. Đoạn đầu tiên có hash khác nhau trước cache breakpoint chỉ ra vị trí prefix đã đổi. Thay đổi chỉ xảy ra sau breakpoint không giải thích được việc mất cache của prefix đó. \n\n#### Giải thích các phương án sai \n\n- **Move the cache breakpoint to the end of the static templates and exclude the later segments.** — Dời cache breakpoint về cuối static templates có thể giữ phần đầu đã cache khi phần sau thay đổi. Cách đó bỏ các prompt segments phía sau khỏi cached prefix và chưa cho biết phần nào khác giữa cache hit và cache miss.\n- **Log the full assembled prompt on every request and diff the stored texts after each episode.** — So sánh full assembled prompts có thể tìm chính xác đoạn văn bản đã thay đổi. Muốn so sánh theo cách này, nhóm phải lưu assembled prompt text, trái với yêu cầu compliance.\n- **Alert when cache_read_input_tokens falls to zero and treat every alert as a rollback signal.** — Cảnh báo khi cache_read_input_tokens bằng 0 cho biết request không đọc input tokens từ cache. Cảnh báo không chỉ ra prompt segment nào thay đổi hay cache đã hết hạn, nên một lần cảnh báo chưa đủ căn cứ để rollback. \n\n#### Từ khóa\n\n- **content hash** — Giá trị tính từ nội dung. Khi hai giá trị tính theo cùng cách khác nhau, nhóm biết nội dung đầu vào khác mà không cần lưu văn bản.\n- **cache breakpoint** — Vị trí đánh dấu phần cuối của prefix dự định đưa vào cache. Để dùng lại phần đó, các prompt segments đến vị trí ấy phải khớp. \n\n#### Khuyến nghị \n\nKhi cache_read_input_tokens về 0, so content hashes theo thứ tự đến cache breakpoint với lần cache hit ngay trước đó. Nếu tất cả đều khớp, kiểm tra cấu hình cache breakpoint trước khi sửa prompt. \n\n#### Tài liệu tham khảo \n\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 47
 },
 {
  "no": 14,
  "id": 10793,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nCustoms paperwork jobs fail intermittently when worker agents call the carrier tools. The shipper documents inside those calls are commercially sensitive, and the compliance standard bars document text from the observability stack. On-call engineers still need to isolate which tool call failed and why.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Capture complete request payloads for failed calls only and delete the records after each incident review."
   },
   {
    "key": "B",
    "text": "Record tool name, argument size, error class, latency, and retry count as attributes on every tool-call span."
   },
   {
    "key": "C",
    "text": "Rerun failed jobs in a staging environment with synthetic documents when an incident review starts."
   },
   {
    "key": "D",
    "text": "Record one success or failure flag for each finished job and page when the failure rate rises."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Ghi metadata trên từng tool-call span để truy được lần gọi lỗi mà vẫn bảo vệ nội dung tài liệu. Tên tool, kích thước đối số, loại lỗi, thời gian chạy và số lần thử lại là các trường phù hợp với tình huống này. Có thể tính kích thước trước khi gửi telemetry và chỉ xuất con số. \n\n#### Giải thích các phương án sai \n\n- **Record one success or failure flag for each finished job and page when the failure rate rises.** — Success or failure flag ở cấp job giúp phát hiện khi tỷ lệ lỗi tăng. Flag chỉ ghi kết quả cuối cùng nên người trực chưa biết tool call nào lỗi hoặc lỗi thuộc loại nào.\n- **Rerun failed jobs in a staging environment with synthetic documents when an incident review starts.** — Chạy lại trong staging với synthetic documents giúp thử một giả thuyết. Lỗi production không xảy ra ở mọi lần chạy nên có thể không lặp lại. Lần chạy thử cũng không cho biết trực tiếp tool call nào đã hỏng trong job gốc.\n- **Capture complete request payloads for failed calls only and delete the records after each incident review.** — Complete request payloads cho thấy dữ liệu đã gửi vào tool, trong đó có document text mà observability stack không được phép thu. Xóa sau incident review vẫn không ngăn được việc đưa tài liệu vào hệ thống ngay khi ghi. \n\n#### Từ khóa\n\n- **tool-call span** — Bản ghi về một lần gọi tool trong trace của job. Người trực có thể xem thời gian, kết quả và các thuộc tính của đúng lần gọi đó. \n\n#### Khuyến nghị \n\nGiữ tắt tính năng thu actual call arguments và results. Kiểm tra một trace thử với synthetic documents để chắc rằng người trực tìm được tool call lỗi và trace không có document text. \n\n#### Tài liệu tham khảo \n\n- [Monitoring — Claude Code](https://code.claude.com/docs/en/monitoring-usage)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Monitoring — Claude Code",
    "url": "https://code.claude.com/docs/en/monitoring-usage"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 46
 },
 {
  "no": 15,
  "id": 13288,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nDuring a customs documentation run, the exception handling worker agent returned a response with stop_reason refusal. The harness classified the turn as an empty completion and resubmitted the identical request 40 times. Every retry returned the same refusal and the shipment job stalled.\n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Raise the harness retry limit for turns that return empty completions."
   },
   {
    "key": "B",
    "text": "Move the exception handling worker agent to a larger model tier and replay the request."
   },
   {
    "key": "C",
    "text": "Classify the refusal as a transient service error and add exponential backoff between retries."
   },
   {
    "key": "D",
    "text": "Detect the refusal stop reason in the harness and revise the triggering context before resubmitting."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Detect the refusal stop reason in the harness and revise the triggering context before resubmitting.** Khi API trả về `stop_reason: refusal`, harness cần chuyển lượt đó sang nhánh xử lý từ chối và báo trạng thái cho supervisor agent. Rà soát ngữ cảnh để sửa dữ liệu sai hoặc làm rõ yêu cầu hợp lệ trước khi gửi lại. Trong đề bài, 40 lần gửi lại cùng một yêu cầu đều bị từ chối và làm shipment job đình trệ.\n\n#### Giải thích các phương án sai\n\n- **Classify the refusal as a transient service error and add exponential backoff between retries.** Exponential backoff giúp giãn cách các lần thử lại khi dịch vụ tạm thời quá tải. Với `refusal`, việc chờ lâu hơn vẫn gửi lại đúng nội dung đã bị từ chối và kéo dài thời gian job bị đình trệ.\n- **Raise the harness retry limit for turns that return empty completions.** Tăng retry limit cho phép thêm lượt thử, nhưng harness vẫn phân loại nhầm `refusal` là empty completion. Kết quả 40 lần thử cho thấy cách này đã tốn thời gian mà không giúp job tiến triển.\n- **Move the exception handling worker agent to a larger model tier and replay the request.** Đổi model tier có thể làm phản hồi khác đi, nhưng không sửa cách harness xử lý `refusal` hoặc xác định điều gì trong ngữ cảnh đã khiến lượt gọi bị từ chối.\n\n#### Từ khóa\n\n- `stop_reason: refusal` là trạng thái trong phản hồi API cho biết Claude đã từ chối tạo câu trả lời, kể cả khi lượt gọi trả về `HTTP 200`.\n- **Exponential backoff** tăng thời gian chờ giữa các lần thử lại để dịch vụ có thời gian phục hồi sau lỗi tạm thời.\n\n#### Khuyến nghị\n\nDừng vòng retry khi nhận `refusal` và lưu tiến độ của job. Nếu có lỗi dữ liệu hoặc yêu cầu hợp lệ cần làm rõ, sửa ngữ cảnh trước khi gửi lại. Nếu việc từ chối là phù hợp hoặc chưa xác định được nguyên nhân, chuyển trường hợp cho người phụ trách rà soát.\n\n#### Tài liệu tham khảo\n\n- [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons#refusal)\n- [Claude API errors](https://platform.claude.com/docs/en/api/errors#retries)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Stop reasons and fallback",
    "url": "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons#refusal"
   },
   {
    "title": "Claude API errors",
    "url": "https://platform.claude.com/docs/en/api/errors#retries"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 101
 },
 {
  "no": 16,
  "id": 10792,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nLast night the supervisor agent delegated a Rotterdam rerouting task to the exception-handling worker. The worker cannot resolve the port closure and returns the task to the supervisor unfinished. The supervisor delegated the same task again with an identical brief, and the cycle repeated until morning. The cycle consumed the token budget that VectorTrail Logistics reserves for all live shipment operations.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Cap delegation attempts for each task in the supervisor and escalate capped tasks to an operator."
   },
   {
    "key": "B",
    "text": "Move all rerouting work into the supervisor agent and retire the exception-handling worker."
   },
   {
    "key": "C",
    "text": "Have the supervisor rewrite the brief before each re-delegation of a returned task."
   },
   {
    "key": "D",
    "text": "Upgrade the exception-handling worker to the newest Opus-tier generation and delegate the task again."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Supervisor cần đếm mọi lần giao lại cùng một tác vụ. Khi đạt giới hạn mà tác vụ vẫn chưa xong, chuyển nó cho người vận hành. Nếu chỉ đếm riêng trong mỗi worker, bộ đếm có thể bắt đầu lại sau mỗi lần chuyển giao và tác vụ tiếp tục tiêu hao ngân sách chung. \n\n#### Giải thích các phương án sai \n\n- **Move all rerouting work into the supervisor agent and retire the exception-handling worker.** — Chuyển toàn bộ rerouting vào supervisor agent bỏ được vòng giao qua lại với exception-handling worker và bỏ luôn worker chuyên trách. Nếu supervisor agent cũng không tìm được tuyến mới, nó vẫn cần stopping condition và cách chuyển việc cho operator.\n- **Have the supervisor rewrite the brief before each re-delegation of a returned task.** — Viết lại brief có thể giúp nếu worker agent thiếu thông tin. Nếu bến cảng đóng cửa vẫn khiến task không xử lý được, supervisor agent có thể cứ giao lại nếu không có giới hạn.\n- **Upgrade the exception-handling worker to the newest Opus-tier generation and delegate the task again.** — Nâng worker lên Opus-tier generation mới có thể giúp nó đưa ra phương án khác. Nếu worker vẫn trả về task chưa xong, việc đổi model không giới hạn số lần supervisor agent giao lại. \n\n#### Từ khóa\n\n- **stopping condition** — Điều kiện buộc agent dừng một vòng lặp. Ở đây, supervisor agent dừng giao lại khi số lần giao task chạm giới hạn. \n\n#### Khuyến nghị \n\nĐếm delegation attempts theo từng task trong supervisor agent. Khi task chạm giới hạn mà vẫn chưa xong, chuyển task cùng brief gần nhất và lý do worker không xử lý được cho operator. \n\n#### Tài liệu tham khảo \n\n- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Building effective agents",
    "url": "https://www.anthropic.com/research/building-effective-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 45
 },
 {
  "no": 17,
  "id": 13289,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nThe customs paperwork worker writes a full page of classification rationale for each line on a Singapore consignment. It returns the rationale in its final message, and its session ends once it reports back. The supervisor shortens each line's rationale to one sentence in the shipment plan. Last week a customs officer queried 14 lines, and only the one-sentence versions remained.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Run the worker as a fork so that it receives the supervisor's full conversation history."
   },
   {
    "key": "B",
    "text": "Tell the supervisor in its system prompt to keep every rationale detail in its summaries."
   },
   {
    "key": "C",
    "text": "Have the worker write each rationale to a shared file and return only the file path."
   },
   {
    "key": "D",
    "text": "Have the supervisor delegate each queried line again so the worker rebuilds its rationale."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Have the worker write each rationale to a shared file and return only the file path.** Worker lưu nguyên văn classification rationale của từng dòng hàng vào shared file trước khi kết thúc phiên. Worker trả file path để supervisor có thể đọc tệp khi cần tóm tắt. Khi có yêu cầu rà soát, nhóm dùng đường dẫn đã lưu để lấy đúng bản giải trình ban đầu.\n\n#### Giải thích các phương án sai\n\n- **Tell the supervisor in its system prompt to keep every rationale detail in its summaries.** Hướng dẫn này có thể giúp supervisor giữ thêm chi tiết. Bản tóm tắt vẫn là văn bản được viết lại và có thể bỏ sót thông tin cần đối chiếu với bản gốc.\n- **Have the supervisor delegate each queried line again so the worker rebuilds its rationale.** Giao lại tác vụ sẽ tạo một bản giải trình mới. Kết quả có thể khác lần đầu vì dữ liệu hoặc mô hình đã thay đổi, nên khó xác minh căn cứ của quyết định ban đầu.\n- **Run the worker as a fork so that it receives the supervisor's full conversation history.** Fork cho worker thêm ngữ cảnh khi bắt đầu. Cách này vẫn cần một bước lưu classification rationale để có thể truy xuất sau khi phiên kết thúc.\n\n#### Từ khóa\n\n- **Shared file** lưu bản giải trình đầy đủ ở nơi supervisor và người rà soát có thể truy cập sau khi phiên worker kết thúc.\n- **File path** chỉ đến bản giải trình đã lưu. Gắn đường dẫn với mã dòng hàng giúp người rà soát mở đúng bản khi có yêu cầu.\n\n#### Khuyến nghị\n\nLưu bản giải trình ban đầu trong nơi lưu trữ dùng chung có thể truy cập sau khi khởi động lại. Gắn file path với từng dòng hàng trong hồ sơ lô hàng và thử mở lại tệp sau khi phiên worker đã kết thúc.\n\n#### Tài liệu tham khảo\n\n- [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system#appendix)\n- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents#forked-subagents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "How we built our multi-agent research system",
    "url": "https://www.anthropic.com/research/multi-agent-research-system#appendix"
   },
   {
    "title": "Subagents in the SDK",
    "url": "https://code.claude.com/docs/en/agent-sdk/subagents#forked-subagents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 102
 },
 {
  "no": 18,
  "id": 10795,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nThe orchestrator replaced a worker container mid-job, and the replacement container resumed the interrupted session with its full transcript. The first resumed model turn requested the carrier booking tool, and the harness reported an unknown tool, which stopped the job. The original container connected the carrier and tracking tool servers when its agent process started. You need resumed jobs to run with every tool their transcripts already use.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Persist the tool connections inside the session transcript alongside the recorded turns."
   },
   {
    "key": "B",
    "text": "Strip the recorded calls to carrier tools from the transcript before the replacement resumes it."
   },
   {
    "key": "C",
    "text": "Append a turn that lists the unavailable tools and directs the model to continue without them."
   },
   {
    "key": "D",
    "text": "Configure the replacement container to connect the same tool servers before it resumes a session."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Container thay thế cần kết nối lại các tool server và thiết lập quyền gọi trước khi tiếp tục phiên. Transcript giúp Claude biết bước đặt chỗ đang dang dở, nhưng để thực hiện bước đó, tiến trình mới phải có kết nối hoạt động với tool của hãng vận chuyển. \n\n#### Giải thích các phương án sai \n\n- **Strip the recorded calls to carrier tools from the transcript before the replacement resumes it.** — Xóa các carrier tool calls cũ khỏi transcript làm mất lịch sử công việc. Harness vẫn chưa kết nối với carrier tool server nên model có thể gặp lại lỗi unknown tool khi cần đặt chỗ.\n- **Persist the tool connections inside the session transcript alongside the recorded turns.** — Lưu thông tin kết nối trong transcript có thể ghi lại server nào đã dùng. Các dòng thông tin ấy không tự mở kết nối. Runtime của replacement container vẫn phải kết nối và đăng ký tools.\n- **Append a turn that lists the unavailable tools and directs the model to continue without them.** — Thêm một lượt liệt kê tools đang thiếu có thể giúp model tránh gọi chúng. Job vẫn thiếu carrier booking tool cần để tiếp tục. \n\n#### Từ khóa\n\n- **session transcript** — Bản ghi các lượt trước đó mà SDK có thể mở lại bằng session ID để khôi phục mạch hội thoại.\n- **ClaudeAgentOptions** — Cấu hình gửi vào SDK để đăng ký MCP servers và chỉ định tool permissions cho runtime mở session. \n\n#### Khuyến nghị \n\nKhi khởi động replacement container, cấp lại các MCP server registrations và tool permissions qua ClaudeAgentOptions. Xác nhận carrier booking tool đã được đăng ký trước khi resume session bằng session ID. \n\n#### Tài liệu tham khảo \n\n- [Migrating from the OpenAI Agents SDK](https://platform.claude.com/cookbook/claude-agent-sdk-04-migrating-from-openai-agents-sdk)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Migrating from the OpenAI Agents SDK",
    "url": "https://platform.claude.com/cookbook/claude-agent-sdk-04-migrating-from-openai-agents-sdk"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 48
 },
 {
  "no": 19,
  "id": 13290,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nThe route planning worker and the exception-handling worker can both call `book_vessel_slot`, which commits a non-refundable carrier booking. The tool runs under the `auto` permission policy in Managed Agents. Last week the exception-handling worker booked a duplicate Singapore slot after the supervisor told it that the operations lead had already approved the change. Leadership now requires an operator to approve every booking with enough context to judge it.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Move the tool to one agent on always_ask and show the requesting agent and booking details."
   },
   {
    "key": "B",
    "text": "Add a rule to each worker's system prompt to ask an operator before it calls the booking tool."
   },
   {
    "key": "C",
    "text": "Have the supervisor review each worker booking request and approve it for the operator."
   },
   {
    "key": "D",
    "text": "Keep the tool on auto and have the supervisor relay operator approval in each delegation."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Move the tool to one agent on `always_ask` and show the requesting agent and booking details.** Chỉ cấp `book_vessel_slot` cho một agent và đặt permission policy của tool thành `always_ask`. Hai worker gửi yêu cầu đặt chỗ qua agent này. Trước khi tool chạy, ứng dụng hiển thị agent yêu cầu, lô hàng và thông tin về chỗ sắp đặt để người vận hành kiểm tra và quyết định cho phép hay từ chối.\n\n#### Giải thích các phương án sai\n\n- **Add a rule to each worker's system prompt to ask an operator before it calls the booking tool.** System prompt có thể hướng worker hỏi người vận hành. Nếu permission policy vẫn là `auto`, tool vẫn có thể chạy khi worker bỏ qua bước hỏi.\n- **Have the supervisor review each worker booking request and approve it for the operator.** Supervisor có thể kiểm tra và bổ sung thông tin cho yêu cầu đặt chỗ. Quyết định của supervisor không đáp ứng yêu cầu người vận hành phải duyệt từng booking.\n- **Keep the tool on `auto` and have the supervisor relay operator approval in each delegation.** Chuyển lời phê duyệt qua delegation có thể cung cấp ngữ cảnh cho worker, nhưng không ràng buộc quyết định của người vận hành với lượt gọi cụ thể. Chính sách `auto` vẫn có thể cho tool chạy mà không chờ xác nhận.\n\n#### Từ khóa\n\n- `always_ask` giữ lượt gọi tool ở trạng thái chờ cho đến khi ứng dụng gửi quyết định cho phép hoặc từ chối cho chính lượt gọi đó.\n- `auto` để Managed Agents đánh giá từng lượt gọi. Hệ thống có thể cho chạy, từ chối hoặc yêu cầu xác nhận.\n\n#### Khuyến nghị\n\nGỡ quyền gọi trực tiếp `book_vessel_slot` khỏi cả hai worker. Trên màn hình duyệt, hiển thị agent yêu cầu, mã lô hàng, hãng vận tải, chỗ sắp đặt và các booking hiện có liên quan để người vận hành có thể phát hiện booking trùng trước khi xác nhận.\n\n#### Tài liệu tham khảo\n\n- [Permission policies](https://platform.claude.com/docs/en/managed-agents/permission-policies)\n- [Secure your Managed Agents deployment](https://platform.claude.com/docs/en/managed-agents/secure-deployment#approve-risky-actions)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Permission policies",
    "url": "https://platform.claude.com/docs/en/managed-agents/permission-policies"
   },
   {
    "title": "Secure your Managed Agents deployment",
    "url": "https://platform.claude.com/docs/en/managed-agents/secure-deployment#approve-risky-actions"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 103
 },
 {
  "no": 20,
  "id": 10797,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nThe supervisor agent rejected three route plans because each plan failed JSON parsing. The delegation trace shows the route planning worker agent produced each plan in one turn. Each recorded worker response ends in the middle of an array. The trace records the same output token count for all three turns. The three requests cover routes with different numbers of stops.\n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The supervisor agent dropped the end of each plan while reading the delegation result."
   },
   {
    "key": "B",
    "text": "The route planning worker agent generated invalid array syntax in each plan."
   },
   {
    "key": "C",
    "text": "The carrier tool returned malformed data that corrupted each plan."
   },
   {
    "key": "D",
    "text": "The configured output token ceiling is below the length of a complete route plan."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Giới hạn output tokens quá thấp là nguyên nhân có khả năng nhất. Ba kế hoạch có số điểm dừng khác nhau nhưng đều bị cắt giữa một mảng tại cùng số token. Kiểm tra stop_reason trong từng phản hồi: giá trị max_tokens xác nhận lượt sinh đã chạm giới hạn; lỗi JSON parsing một mình chưa chứng minh được điều đó. \n\n#### Giải thích các phương án sai \n\n- **The supervisor agent dropped the end of each plan while reading the delegation result.** — Nếu supervisor agent làm mất phần cuối khi đọc delegation result, trace vẫn có thể ghi đầy đủ câu trả lời của worker. Trong tình huống này, worker responses đã dừng giữa array ngay trong trace.\n- **The carrier tool returned malformed data that corrupted each plan.** — Malformed data từ carrier tool có thể làm nội dung route plan sai. Riêng điều đó chưa giải thích được vì sao mọi worker response đều dừng giữa array ở cùng số output tokens.\n- **The route planning worker agent generated invalid array syntax in each plan.** — Invalid array syntax có thể khiến JSON parsing thất bại. Chỉ riêng lỗi cú pháp chưa giải thích được vì sao câu trả lời cho các tuyến khác nhau lại dừng ở cùng số token. \n\n#### Từ khóa\n\n- **output token ceiling** — Số output tokens tối đa mà mô hình được phép tạo cho một câu trả lời.\n- **stop_reason** — Trường cho biết vì sao mô hình ngừng tạo câu trả lời. Giá trị max_tokens cho biết mô hình đã chạm giới hạn đã cấu hình. \n\n#### Khuyến nghị \n\nKhi JSON parsing thất bại và trace cho thấy worker responses đều dừng ở cùng số output tokens, hãy kiểm tra stop_reason. Nếu giá trị là max_tokens, hãy thử tăng giới hạn phù hợp và kiểm tra route plan có hoàn chỉnh hay không. \n\n#### Tài liệu tham khảo \n\n- [Stop reasons and fallback — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons#max-tokens)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Stop reasons and fallback — Claude Platform Docs",
    "url": "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons#max-tokens"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 50
 },
 {
  "no": 21,
  "id": 13286,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nVectorTrail Logistics moves half of its in-flight shipment conversations to the newest model generation during a maintenance window. On the first request after the move, each moved job bills a full cache write with zero cache reads, and reads recover on later requests. Jobs that stayed on the old model keep normal cache reads through the same window.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Prompt caches attach to one model and rebuild on the first request after a move."
   },
   {
    "key": "B",
    "text": "The cache write price changed between the old and the new model generation."
   },
   {
    "key": "C",
    "text": "The maintenance window outlasted the cache lifetime before the first moved request arrived."
   },
   {
    "key": "D",
    "text": "The stored conversation history is invalid on the new model and every job must restart."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Prompt caches attach to one model and rebuild on the first request after a move.** Các lô hàng được chuyển sang model mới không thể đọc prompt cache đã tạo trên model cũ. Yêu cầu đầu tiên ghi lại phần đầu prompt đủ điều kiện vào cache của model mới. Các yêu cầu sau đọc lại phần đó khi nội dung khớp và cache còn hiệu lực. Các lô hàng ở lại model cũ tiếp tục đọc cache như bình thường.\n\n#### Giải thích các phương án sai\n\n- **The cache write price changed between the old and the new model generation.** Cache write price có thể khác giữa các model và ảnh hưởng đến số tiền phải trả. Thay đổi đơn giá không giải thích vì sao số token đọc từ cache bằng 0 ở yêu cầu đầu tiên rồi phục hồi ở các yêu cầu sau.\n- **The maintenance window outlasted the cache lifetime before the first moved request arrived.** Cache lifetime hết hạn cũng có thể khiến một yêu cầu phải ghi cache mới. Trong tình huống này, các lô hàng ở lại model cũ vẫn đọc cache bình thường trong cùng thời gian bảo trì, còn hiện tượng ghi lại cache xảy ra nhất quán ở nhóm đổi model.\n- **The stored conversation history is invalid on the new model and every job must restart.** Cache miss chỉ cho biết yêu cầu không dùng lại được cache hiện có. Dữ liệu cho thấy model mới đã ghi cache và các yêu cầu sau đọc được cache đó, nên không có căn cứ để yêu cầu khởi động lại mọi tác vụ.\n\n#### Từ khóa\n\n- **Prompt cache** lưu phần đầu của prompt để các yêu cầu có nội dung khớp có thể dùng lại. Claude quản lý cache riêng cho từng model.\n- `cache_creation_input_tokens` đếm token ghi vào cache. `cache_read_input_tokens` đếm token đọc lại từ cache.\n\n#### Khuyến nghị\n\nDự trù chi phí ghi cache và độ trễ cho yêu cầu đầu tiên khi chuyển các hội thoại đang chạy sang model mới. Theo dõi hai trường usage để xác nhận yêu cầu đầu ghi cache và các yêu cầu tiếp theo đọc lại được phần đầu prompt dùng chung.\n\n#### Tài liệu tham khảo\n\n- [Cache diagnostics](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics#cache-miss-reason-types)\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Cache diagnostics",
    "url": "https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics#cache-miss-reason-types"
   },
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 99
 },
 {
  "no": 22,
  "id": 13285,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nWhen a shipment plan comes out wrong, engineers find separate trace fragments for the supervisor and for each worker agent, with no link between them. Reconstructing a single shipment means matching timestamps across the fragments by hand.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Add the shipment identifier to every log line and join the fragments with queries afterward."
   },
   {
    "key": "B",
    "text": "Give each worker agent a dedicated tracing backend and compare the separate timelines during incident review."
   },
   {
    "key": "C",
    "text": "Propagate the supervisor trace context into every worker call and record each delegation as a child span."
   },
   {
    "key": "D",
    "text": "Raise the log level to debug on every agent and read the interleaved output during incidents."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Propagate the supervisor trace context into every worker call and record each delegation as a child span.** Khi giao việc, supervisor tạo một child span và truyền trace context của span đó sang worker. Worker dùng cùng trace ID và liên kết span xử lý của mình với span giao việc. Khi kế hoạch vận chuyển sai, kỹ sư có thể mở một trace để xem supervisor đã giao việc gì, worker nào xử lý và tool call nào gặp lỗi.\n\n#### Giải thích các phương án sai\n\n- **Give each worker agent a dedicated tracing backend and compare the separate timelines during incident review.** Tracing backend riêng giúp xem hoạt động của từng worker, nhưng các timeline vẫn thiếu liên kết cho biết worker xử lý lần giao việc nào của supervisor.\n- **Add the shipment identifier to every log line and join the fragments with queries afterward.** Shipment identifier giúp tìm log của cùng một lô hàng. Nếu lô hàng có nhiều lần lập kế hoạch hoặc thử lại, chỉ dựa vào mã này vẫn khó xác định lần giao việc nào dẫn đến một tool call cụ thể.\n- **Raise the log level to debug on every agent and read the interleaved output during incidents.** Debug logs cung cấp thêm chi tiết để điều tra. Chúng làm tăng lượng dữ liệu phải đọc và vẫn thiếu liên kết trực tiếp giữa các trace fragments.\n\n#### Từ khóa\n\n- **Trace context** mang trace ID và thông tin về span cha qua ranh giới giữa các dịch vụ. Dịch vụ nhận dùng chúng để nối công việc của mình vào đúng trace.\n- **Child span** ghi lại một thao tác thuộc thao tác lớn hơn. Ví dụ, span xử lý của worker có thể nằm dưới span mà supervisor tạo khi giao việc.\n\n#### Khuyến nghị\n\nVới các worker call qua HTTP, truyền trace context bằng header `traceparent`. Kiểm tra một lượt lập kế hoạch mẫu để xác nhận các lần giao việc và tool call của worker xuất hiện đúng nhánh trong cùng trace.\n\n#### Tài liệu tham khảo\n\n- [Context propagation](https://opentelemetry.io/docs/concepts/context-propagation/)\n- [Trace Context](https://www.w3.org/TR/trace-context/#traceparent-header)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Context propagation",
    "url": "https://opentelemetry.io/docs/concepts/context-propagation/"
   },
   {
    "title": "Trace Context",
    "url": "https://www.w3.org/TR/trace-context/#traceparent-header"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 98
 },
 {
  "no": 23,
  "id": 10796,
  "type": "single",
  "select": 1,
  "question": "You are a platform engineer at VectorTrail Logistics. The company runs a multi-agent system that coordinates shipment planning across road, rail, and sea. A supervisor agent delegates route planning, customs paperwork, and exception handling to worker agents that call carrier and tracking tools. The system serves live operations in Rotterdam, Singapore, and Chicago, and long-running jobs must survive restarts and model upgrades.\n\nWorker agents at VectorTrail Logistics can call 240 carrier, customs, and tracking tools. Loading every schema consumes a third of the context window before planning starts, and tool selection accuracy fell as the catalog grew.\n\nWhich approach should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A split of the catalog across two worker agents with half each"
   },
   {
    "key": "B",
    "text": "A tool search tool with the full catalog deferred until discovery"
   },
   {
    "key": "C",
    "text": "One consolidated tool with an action parameter that names the operation"
   },
   {
    "key": "D",
    "text": "Shorter descriptions for every tool in the catalog"
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Dùng tool search và hoãn nạp schema của danh mục 240 tool. Khi worker cần thực hiện một thao tác, kết quả tìm kiếm cung cấp schema của các tool phù hợp. Nhờ đó bước lập kế hoạch ban đầu không phải dành context cho cả danh mục. \n\n#### Giải thích các phương án sai \n\n- **One consolidated tool with an action parameter that names the operation** — Consolidated tool giảm số schemas phải nạp ban đầu. Model vẫn phải chọn đúng thao tác qua action parameter và truyền đúng arguments cho thao tác đó. Giao diện chung không tự tìm và nạp tool schemas phù hợp khi cần.\n- **A split of the catalog across two worker agents with half each** — Chia đều catalog để mỗi worker agent có 120 tool schemas. Mỗi worker agent vẫn phải nạp cả 120 schemas trước khi planning, kể cả tools chỉ dùng cho task khác.\n- **Shorter descriptions for every tool in the catalog** — Rút ngắn tool descriptions có thể giảm số token mỗi schema dùng. Cả 240 schemas vẫn được nạp trước. Mô tả ngắn đi cũng có thể mất chi tiết giúp model phân biệt các tools tương tự. \n\n#### Từ khóa\n\n- **tool search tool** — Tool tìm định nghĩa phù hợp trong catalog và đưa tool schemas tìm được vào context window khi agent cần dùng. \n\n#### Khuyến nghị \n\nKhi catalog lớn chiếm nhiều context window, dùng tool search tool cho các tools chỉ cần ở một số task. Kiểm tra trên các task đại diện xem worker agent tìm đúng tool và lượng context dành cho tool schemas có giảm không. \n\n#### Tài liệu tham khảo \n\n- [Tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Tool search tool",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 49
 },
 {
  "no": 24,
  "id": 10815,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nA proposed autonomy policy lets the agent open service tickets and send replies with no review, and reserves human approval for warranty payout recommendations. Every action can fire while the agent reads untrusted owner messages beside warranty records. A security architect challenges the policy before sign-off.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The main exposure is ticket volume rather than data leaving through replies."
   },
   {
    "key": "B",
    "text": "The policy is sound once payout recommendations carry human review."
   },
   {
    "key": "C",
    "text": "The policy fails only if the agent later gains code execution tools."
   },
   {
    "key": "D",
    "text": "The unreviewed reply channel gives injected instructions a direct path to move warranty data out."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Unreviewed reply channel cho phép dữ liệu trong warranty records rời hệ thống: agent có thể đọc hồ sơ, tiếp nhận untrusted owner messages rồi tự gửi câu trả lời. Theo hướng dẫn của Anthropic, dữ liệu bên ngoài có thể chứa injected instructions. Trong tình huống này, chỉ kiểm tra đề xuất chi trả bảo hành vẫn để ngỏ đường gửi dữ liệu qua tin nhắn. \n\n#### Giải thích các phương án sai \n\n- **The policy fails only if the agent later gains code execution tools.** — Code execution tools có thể mở thêm các loại hành động. Quyền gửi phản hồi đã đủ để agent đưa warranty data vào thư gửi đi dù không có công cụ chạy mã.\n- **The main exposure is ticket volume rather than data leaving through replies.** — Ticket volume cao có thể tăng tải cho đội hỗ trợ. Rủi ro đó vẫn để ngỏ khả năng dữ liệu trong warranty records bị tiết lộ qua phản hồi tự gửi.\n- **The policy is sound once payout recommendations carry human review.** — Human review dành cho warranty payout recommendations kiểm soát các đề xuất chi trả. Owner replies không đi qua bước duyệt đó và vẫn có thể truyền dữ liệu ra ngoài. \n\n#### Từ khóa\n\n- **unreviewed reply channel** — Kênh cho phép agent gửi câu trả lời đi mà chưa có người kiểm tra. Vì câu trả lời có thể chứa dữ liệu agent đã đọc, quyền gửi tin cũng là một quyền cần kiểm soát. \n\n#### Khuyến nghị \n\nKiểm tra những gì agent vừa có thể đọc vừa có thể gửi ra ngoài. Nếu một phản hồi có thể mang theo warranty records, hãy kiểm tra nội dung hoặc yêu cầu phê duyệt trước khi gửi. \n\n#### Tài liệu tham khảo \n\n- [Mitigate jailbreaks and prompt injections — Claude Platform Docs](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Mitigate jailbreaks and prompt injections — Claude Platform Docs",
    "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 68
 },
 {
  "no": 25,
  "id": 10813,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nA single policy filter with one global threshold reviews every drafted ticket action and every drafted owner response before release. Monthly telemetry shows the filter blocked 130 legitimate ticket actions and passed four responses that quoted internal repair notes. A blocked ticket action is retried without loss. A sent response cannot be recalled.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The four passed responses show the filter model needs retraining before any threshold change."
   },
   {
    "key": "B",
    "text": "The threshold should be set for each channel, strict for responses and loose for ticket actions."
   },
   {
    "key": "C",
    "text": "The filter needs one stricter global threshold that blocks more traffic on both channels."
   },
   {
    "key": "D",
    "text": "A stronger system prompt on response drafting should replace the filter on the response channel."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Đặt threshold riêng cho owner responses và ticket actions. Bốn phản hồi đã gửi làm lộ internal repair notes và không thể thu hồi; kênh này cần kiểm tra nghiêm hơn. Với ticket actions, 130 thao tác hợp lệ đã bị chặn và có thể thử lại mà không mất dữ liệu; nên thử ngưỡng ít nghiêm hơn. Anthropic đánh giá cả khả năng ngăn nội dung có hại lẫn việc từ chối nhầm nội dung hợp lệ; hướng điều chỉnh cho hai kênh ở đây được suy ra từ hậu quả trong đề. \n\n#### Giải thích các phương án sai \n\n- **The filter needs one stricter global threshold that blocks more traffic on both channels.** — Một global threshold nghiêm hơn có thể chặn thêm phản hồi chứa thông tin nội bộ. Cùng lúc, nó cũng có thể chặn thêm ticket actions hợp lệ trên channel đã có nhiều trường hợp chặn nhầm.\n- **The four passed responses show the filter model needs retraining before any threshold change.** — Retraining có thể cần thiết nếu policy filter khó phân biệt phản hồi an toàn và phản hồi gây lộ thông tin ở các threshold khác nhau. Bốn phản hồi bị bỏ lọt ở threshold hiện tại chưa cho biết retraining phải diễn ra trước khi điều chỉnh threshold.\n- **A stronger system prompt on response drafting should replace the filter on the response channel.** — System prompt chặt hơn có thể giảm số bản nháp chứa internal repair notes. Nếu prompt thay policy filter, owner responses sẽ mất bước kiểm tra độc lập ngay trước khi gửi. \n\n#### Từ khóa\n\n- **policy filter** — Bộ kiểm tra quyết định cho qua hay chặn một hành động. Cùng một ngưỡng có thể chặn quá nhiều thao tác hợp lệ ở một kênh nhưng vẫn bỏ lọt nội dung nhạy cảm ở kênh khác. \n\n#### Khuyến nghị \n\nDùng các ví dụ đã gán nhãn riêng cho ticket actions và owner responses để thử từng ngưỡng. Ưu tiên ngăn lộ dữ liệu ở kênh gửi tin và theo dõi số ticket hợp lệ bị chặn nhầm ở kênh hành động. \n\n#### Tài liệu tham khảo \n\n- [Constitutional Classifiers](https://www.anthropic.com/research/constitutional-classifiers)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Constitutional Classifiers",
    "url": "https://www.anthropic.com/research/constitutional-classifiers"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 66
 },
 {
  "no": 26,
  "id": 12598,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nA ticket-triage turn produces one assistant message with two tool_use blocks: a warranty lookup and a service-history lookup. The integration returns the warranty result in one user message, then sends the service-history result in a second user message once that call completes. Traces from the following week show the agent now issues one tool call at a time, and triage turns take longer.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Execute both lookups concurrently and return the two results in a single user message."
   },
   {
    "key": "B",
    "text": "Add a system-prompt line that tells the agent to plan its tool calls before acting."
   },
   {
    "key": "C",
    "text": "Disable parallel tool calls on the triage route."
   },
   {
    "key": "D",
    "text": "Shorten the descriptions of the two lookup tools."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Execute both lookups concurrently and return the two results in a single user message.** Lượt tra cứu bảo hành và lượt tra cứu lịch sử bảo dưỡng không phụ thuộc vào nhau, nên ứng dụng có thể chạy cả hai đồng thời. Sau đó, gửi một tin nhắn `user` chứa cả hai khối `tool_result`, mỗi khối mang `tool_use_id` tương ứng. Claude nhận đủ dữ liệu để tiếp tục phân loại ticket trong một lượt.\n\n#### Giải thích các phương án sai\n\n- **Disable parallel tool calls on the triage route.** Tắt parallel tool calls buộc Claude yêu cầu từng lượt tra cứu riêng. Hai lượt tra cứu độc lập sẽ phải chờ nhau, nên phương án này duy trì độ trễ mà nhóm muốn giảm.\n- **Add a system-prompt line that tells the agent to plan its tool calls before acting.** Hướng dẫn lập kế hoạch có thể ảnh hưởng đến cách Claude chọn công cụ. Trong đề bài, Claude đã yêu cầu cả hai lượt tra cứu trong cùng một tin nhắn. Ứng dụng vẫn cần sửa cách gửi kết quả.\n- **Shorten the descriptions of the two lookup tools.** Mô tả ngắn hơn có thể giảm số token đầu vào. Việc này không thay đổi cách ứng dụng chạy các lượt tra cứu hoặc gửi hai kết quả về Claude.\n\n#### Từ khóa\n\n- **Parallel tool calls** cho phép Claude yêu cầu nhiều lượt gọi công cụ trong một tin nhắn `assistant`. Ứng dụng quyết định có chạy đồng thời hay không dựa trên quan hệ phụ thuộc giữa các lượt gọi.\n- `tool_use_id` nối mỗi khối `tool_result` với lượt gọi đã tạo ra kết quả đó, kể cả khi các lượt gọi hoàn tất theo thứ tự khác nhau.\n\n#### Khuyến nghị\n\nKhi một tin nhắn `assistant` có nhiều khối `tool_use`, chạy đồng thời các lượt gọi chỉ đọc và độc lập. Gửi một khối `tool_result` cho mỗi lượt gọi trong cùng tin nhắn `user` ngay sau đó. Nếu một lượt gọi thất bại, trả kết quả của lượt đó với `is_error: true`.\n\n#### Tài liệu tham khảo\n\n- [Parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Parallel tool use",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 89
 },
 {
  "no": 27,
  "id": 12603,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nAfter the team ingested a new batch of vehicle manuals, turns that end with stop_reason refusal rose sharply. Each refused turn contains retrieved passages from manuals of one supplier, and those passages contain garbled character sequences from a failed text extraction. The owner messages in the refused conversations are routine service questions.\n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A model tier change tightened refusal behavior for automotive service content."
   },
   {
    "key": "B",
    "text": "The guardrail stack blocks responses that cite content from the new supplier."
   },
   {
    "key": "C",
    "text": "Corrupted passages from the ingestion pipeline enter the context and trigger the declines."
   },
   {
    "key": "D",
    "text": "Owners embedded adversarial instructions inside the refused service questions."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Corrupted passages from the ingestion pipeline enter the context and trigger the declines.** Ingestion pipeline đã đưa văn bản bị lỗi trích xuất vào kho tài liệu. Khi các đoạn này được truy xuất, Claude nhận chúng trong context cùng với câu hỏi của chủ xe. Vì các đoạn lỗi xuất hiện trong mọi lượt bị từ chối sau khi nhập tài liệu mới, chúng là nguyên nhân có khả năng cao nhất.\n\n#### Giải thích các phương án sai\n\n- **A model tier change tightened refusal behavior for automotive service content.** Đổi model tier có thể làm hành vi từ chối thay đổi, nhưng đề bài chỉ ghi nhận việc nhập lô tài liệu mới. Các lượt bị từ chối đều có chung dấu hiệu cụ thể là đoạn văn bị lỗi trích xuất.\n- **The guardrail stack blocks responses that cite content from the new supplier.** Guardrail stack có thể chặn phản hồi nếu có quy tắc tương ứng. Ở đây, tín hiệu quan sát được là `stop_reason: refusal` từ API và văn bản lỗi trong context. Đề bài không đưa ra bằng chứng về quy tắc chặn trích dẫn theo nhà cung cấp.\n- **Owners embedded adversarial instructions inside the refused service questions.** Adversarial instructions trong tin nhắn có thể khiến agent xử lý sai, nhưng các tin nhắn được mô tả là câu hỏi bảo dưỡng thông thường. Dấu hiệu bất thường lặp lại nằm trong các đoạn tài liệu truy xuất.\n\n#### Từ khóa\n\n- **Retrieved passages** là các đoạn tài liệu được tìm và đưa vào context. Nếu văn bản trích xuất bị lỗi, Claude sẽ nhận chính phiên bản lỗi đó khi đoạn văn được truy xuất.\n- `stop_reason: refusal` cho biết Claude đã từ chối tạo câu trả lời. Riêng giá trị này không xác định đoạn đầu vào nào gây ra việc từ chối.\n\n#### Khuyến nghị\n\nTrong môi trường kiểm thử, giữ nguyên câu hỏi, mô hình và cấu hình, rồi so sánh kết quả giữa đoạn văn bị lỗi và cùng đoạn đó sau khi trích xuất lại. Nếu việc từ chối giảm khi dùng văn bản đã sửa, tạm loại các đoạn lỗi khỏi chỉ mục và kiểm tra chất lượng văn bản trước khi lập chỉ mục lại.\n\n#### Tài liệu tham khảo\n\n- [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons#refusal)\n- [Enhancing RAG with Contextual Retrieval](https://platform.claude.com/cookbook/capabilities-contextual-embeddings-guide)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Stop reasons and fallback",
    "url": "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons#refusal"
   },
   {
    "title": "Enhancing RAG with Contextual Retrieval",
    "url": "https://platform.claude.com/cookbook/capabilities-contextual-embeddings-guide"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 94
 },
 {
  "no": 28,
  "id": 10816,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nAn adversarial test embedded an instruction in an owner message, and the agent quoted warranty records back to the sender. The team plans a split design. A reading component ingests untrusted messages and holds no tools. A tool-holding component receives only a structured summary with fixed fields validated against enumerations and length limits, and never reads raw messages. Leadership asks which property of the split closes the demonstrated exploit path.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Injected text no longer enters any model context in the pipeline."
   },
   {
    "key": "B",
    "text": "The reading component now detects and removes each injected instruction."
   },
   {
    "key": "C",
    "text": "Injected instructions no longer share context with a component that can invoke tools."
   },
   {
    "key": "D",
    "text": "The structured summary can no longer carry attacker-influenced content."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- Tách reading component khỏi tool-holding component chặn đường truyền trực tiếp đã được kiểm thử: chỉ thành phần đọc thấy nguyên văn owner message, còn thành phần có quyền gọi công cụ nhận structured summary đã qua kiểm tra. Anthropic mô tả cách cô lập nội dung không tin cậy bằng việc chuyển các dữ kiện có cấu trúc, đồng thời lưu ý đầu ra trung gian vẫn có thể chịu ảnh hưởng của đầu vào.\n\n**Ghi chú:** Cách diễn đạt tuyệt đối trong đáp án chỉ phù hợp khi nói về đường truyền trực tiếp của raw owner message. Nếu bất kỳ field nào của structured summary vẫn cho phép free text và chỉ kiểm tra length limit, không thể kết luận rằng tool-holding component sẽ không bao giờ nhận được injected instructions. Cần xác minh constraints của từng field.\n\n#### Giải thích các phương án sai\n\n- **The reading component now detects and removes each injected instruction.** — Phát hiện và loại từng injected instruction cần cơ chế nhận diện riêng. Reading component có thể tạo structured summary theo các fields được phép dù chưa nhận diện được tất cả các chỉ dẫn chèn vào.\n- **Injected text no longer enters any model context in the pipeline.** — Raw owner messages vẫn đi vào context của reading component để được đọc. Việc component đó không có tools giới hạn các hành động nó có thể thực hiện.\n- **The structured summary can no longer carry attacker-influenced content.** — Validation giới hạn fields và giá trị được chuyển tiếp. Nội dung owner message vẫn có thể ảnh hưởng đến việc reading component chọn giá trị nào trong số các giá trị được phép.\n\n#### Từ khóa\n\n- **structured summary** — Bản tóm tắt theo các trường có quy tắc kiểm tra cụ thể. Một trường chỉ nhận giá trị trong danh sách cho phép giới hạn nội dung chặt hơn một trường văn bản tự do chỉ bị giới hạn độ dài.\n\n#### Khuyến nghị\n\nKiểm tra từng trường mà reading component gửi sang tool-holding component. Phân biệt trường chỉ nhận giá trị cố định với trường còn nhận văn bản tự do trước khi kết luận mức độ cách ly.\n\n#### Tài liệu tham khảo\n\n- [How we contain Claude across products](https://www.anthropic.com/research/how-we-contain-claude)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "How we contain Claude across products",
    "url": "https://www.anthropic.com/research/how-we-contain-claude"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 69
 },
 {
  "no": 29,
  "id": 12599,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nAn inbound message classifier screens owner messages and rejects those it labels as prompt injection. No other guardrail sits between the classifier and the agent tools. Last week a crafted warranty claim passed the classifier, and the agent then called `close_ticket` on 43 open tickets. The classifier scored the message as safe with high confidence.\n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A statistical filter cannot catch every novel injection, and no deterministic control guarded the tool layer."
   },
   {
    "key": "B",
    "text": "The system prompt lacked an instruction to ignore commands that arrive inside owner messages."
   },
   {
    "key": "C",
    "text": "The tool descriptions did not tell the model that inbound owner content is untrusted."
   },
   {
    "key": "D",
    "text": "The classifier confidence threshold was set too high for messages in the warranty-claim category."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **A statistical filter cannot catch every novel injection, and no deterministic control guarded the tool layer.** Inbound message classifier đã bỏ sót prompt injection dù chấm tin nhắn là an toàn với độ tin cậy cao. Tại tool layer, ứng dụng thiếu quy tắc kiểm tra quyền trước khi thực thi `close_ticket`, nên việc classifier đánh giá sai có thể dẫn đến đóng 43 ticket.\n\n#### Giải thích các phương án sai\n\n- **The classifier confidence threshold was set too high for messages in the warranty-claim category.** Điều chỉnh classifier confidence threshold có thể thay đổi số tin nhắn bị chặn. Đề bài chỉ cho biết classifier chấm nhầm tin nhắn là an toàn với độ tin cậy cao, nên chưa đủ căn cứ quy lỗi cho ngưỡng của riêng nhóm warranty claim. Chỉnh ngưỡng cũng không bổ sung kiểm tra quyền gọi tool.\n- **The system prompt lacked an instruction to ignore commands that arrive inside owner messages.** Một hướng dẫn như vậy có thể giúp mô hình nhận ra rằng nội dung tin nhắn không có quyền ra lệnh. Đề bài không cho biết system prompt có thiếu hướng dẫn này hay không. Quyền đóng ticket vẫn cần được ứng dụng kiểm tra trước khi thực thi.\n- **The tool descriptions did not tell the model that inbound owner content is untrusted.** Tool descriptions có thể hướng dẫn mô hình khi nào nên đề xuất một lời gọi. Quyền thực thi vẫn phải do ứng dụng kiểm tra, kể cả khi mô hình đề xuất đóng ticket ngoài phạm vi được phép.\n\n#### Từ khóa\n\n- **Statistical filter** dự đoán tin nhắn có chứa prompt injection hay không. Độ tin cậy cao vẫn có thể đi kèm dự đoán sai.\n- **Deterministic control** là quy tắc do ứng dụng thực thi trước khi chạy tool. Ví dụ, ứng dụng chỉ cho phép đóng ticket nếu quyền đã xác minh bao gồm đúng ticket đó.\n\n#### Khuyến nghị\n\nKiểm tra quyền đối với từng ticket trước khi chạy `close_ticket` và yêu cầu nhân viên có thẩm quyền phê duyệt thao tác đóng hàng loạt. Trong ca kiểm thử, giả lập classifier trả về kết quả an toàn và xác nhận rằng tool layer vẫn chặn các lời gọi ngoài phạm vi được phép.\n\n#### Tài liệu tham khảo\n\n- [How we contain Claude across products](https://www.anthropic.com/research/how-we-contain-claude)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "How we contain Claude across products",
    "url": "https://www.anthropic.com/research/how-we-contain-claude"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 90
 },
 {
  "no": 30,
  "id": 12604,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nAn owner disputes a warranty answer, and the recorded response gives no way to tell which manual passage the agent relied on. Message-level traces confirm the retrieved documents entered the context, but not which passage produced the disputed claim.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Request cited output from the model and record the referenced document identifiers and passage locations on each trace."
   },
   {
    "key": "B",
    "text": "Store the full retrieved context beside every response and search the stored text when a dispute arrives."
   },
   {
    "key": "C",
    "text": "Rerun the disputed question against the current manual set and compare the two answers during the review."
   },
   {
    "key": "D",
    "text": "Add a prompt instruction that tells the agent to append a list of source titles to every answer."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Request cited output from the model and record the referenced document identifiers and passage locations on each trace.** Bật Citations để Claude có thể đính kèm trích dẫn vào từng khối văn bản trả lời. Khi ghi trace, ánh xạ `document_index` của trích dẫn sang mã tài liệu nội bộ và lưu vị trí đoạn trích cùng khối văn bản tương ứng. Khi có tranh chấp, người rà soát có thể mở đúng đoạn nguồn và đối chiếu với nhận định về bảo hành.\n\n#### Giải thích các phương án sai\n\n- **Store the full retrieved context beside every response and search the stored text when a dispute arrives.** Lưu toàn bộ retrieved context giúp xem lại những gì mô hình đã nhận. Việc tìm kiếm sau đó chỉ cho biết đoạn nào có thể liên quan và vẫn thiếu liên kết giữa nhận định cụ thể với đoạn được trích dẫn trong câu trả lời gốc.\n- **Add a prompt instruction that tells the agent to append a list of source titles to every answer.** Danh sách source titles giúp tìm tài liệu, nhưng thiếu số trang hoặc vị trí đoạn văn và không cho biết nguồn nào hỗ trợ từng nhận định.\n- **Rerun the disputed question against the current manual set and compare the two answers during the review.** Chạy lại giúp kiểm tra agent trả lời thế nào với tài liệu hiện tại. Tài liệu hoặc kết quả truy xuất có thể đã thay đổi, nên câu trả lời mới không xác định được đoạn đã được trích dẫn trong lần trả lời gốc.\n\n#### Từ khóa\n\n- **Citations** liên kết khối văn bản trả lời với đoạn nguồn ở vị trí cụ thể, chẳng hạn một khoảng trang trong PDF hoặc một khoảng ký tự trong tài liệu văn bản.\n- `document_index` là vị trí của tài liệu trong danh sách tài liệu của yêu cầu. Ứng dụng cần ánh xạ vị trí này sang mã tài liệu ổn định để tìm lại đúng nguồn về sau.\n\n#### Khuyến nghị\n\nGhi mã và phiên bản tài liệu, vị trí đoạn trích và khối văn bản trả lời tương ứng vào trace của lần trả lời gốc. Khi rà soát, kiểm tra xem đoạn trích có thực sự hỗ trợ nhận định đang bị tranh chấp hay không.\n\n#### Tài liệu tham khảo\n\n- [Citations](https://platform.claude.com/docs/en/build-with-claude/citations)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Citations",
    "url": "https://platform.claude.com/docs/en/build-with-claude/citations"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 95
 },
 {
  "no": 31,
  "id": 12600,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nAn owner received no answer after asking how to disable a safety interlock. The request log shows the final API call returned HTTP 200 and the response carries stop_reason refusal with no text content. The guardrail stack logged no intervention for the turn.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A transient API failure dropped the response text before it reached the agent."
   },
   {
    "key": "B",
    "text": "The guardrail stack suppressed the response after the model generated it."
   },
   {
    "key": "C",
    "text": "The model declined the request and the turn completed as a normal API response."
   },
   {
    "key": "D",
    "text": "The response reached an output token ceiling before any text was generated."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **The model declined the request and the turn completed as a normal API response.** Claude API trả về `HTTP 200` với `stop_reason: refusal`. Lượt gọi API đã hoàn tất và lý do dừng cho biết Claude từ chối tạo câu trả lời. Trong trường hợp này, phản hồi không có văn bản để ứng dụng hiển thị.\n\n#### Giải thích các phương án sai\n\n- **The guardrail stack suppressed the response after the model generated it.** Guardrail stack của ứng dụng có thể chặn đầu ra nếu được cấu hình để làm vậy. Ở đây, API đã trả về `refusal` và log của guardrail stack không ghi nhận can thiệp.\n- **A transient API failure dropped the response text before it reached the agent.** Transient API failure có thể làm gián đoạn việc nhận dữ liệu. Trong tình huống này, ứng dụng đã nhận `HTTP 200` cùng lý do dừng rõ ràng là `refusal`, đủ để giải thích vì sao không có văn bản.\n- **The response reached an output token ceiling before any text was generated.** Khi Claude dừng vì chạm giới hạn output token đã thiết lập, API trả về `stop_reason: max_tokens`. Giá trị quan sát được ở đây là `refusal`.\n\n#### Từ khóa\n\n- **HTTP 200** cho biết API đã xử lý yêu cầu thành công. Ứng dụng vẫn cần đọc nội dung phản hồi để biết kết quả của lượt gọi.\n- `stop_reason` cho biết vì sao Claude dừng. `refusal` biểu thị việc từ chối, còn `max_tokens` biểu thị việc chạm giới hạn output token đã thiết lập.\n\n#### Khuyến nghị\n\nXử lý `refusal` bằng một nhánh riêng. Hiển thị thông báo ngắn rằng trợ lý không thể hướng dẫn vô hiệu hóa cơ chế an toàn, đồng thời hướng khách đến quy trình hỗ trợ chính thức.\n\n#### Tài liệu tham khảo\n\n- [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Stop reasons and fallback",
    "url": "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 91
 },
 {
  "no": 32,
  "id": 10814,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nDriveSphere Mobility signed a zero-data-retention agreement with the model provider, and the public privacy notice tells owners that support messages are not stored. A platform engineer then enabled full message capture on the agent spans, and owner messages now sit in the trace backend for 90 days. A privacy review asks whether the deployment honors the notice.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The capture stays acceptable while trace access remains restricted to the on-call group and its managers."
   },
   {
    "key": "B",
    "text": "The agreement extends to downstream telemetry stores, and the trace backend inherits the zero-retention guarantee."
   },
   {
    "key": "C",
    "text": "Span content counts as derived telemetry rather than stored messages, so the notice stays honored as written."
   },
   {
    "key": "D",
    "text": "The agreement limits retention at the provider only, and the span capture breaks the notice on the company side."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Zero-data-retention agreement điều chỉnh việc lưu giữ dữ liệu ở phía model provider trong phạm vi thỏa thuận. Theo đề, chính DriveSphere đã bật full message capture và chuyển nội dung đến trace backend của công ty. Bản sao tồn tại 90 ngày ở đó vẫn mâu thuẫn với privacy notice nói rằng support messages không được lưu. \n\n#### Giải thích các phương án sai \n\n- **Span content counts as derived telemetry rather than stored messages, so the notice stays honored as written.** — Agent span có thể chứa telemetry như thời gian xử lý. Tuy nhiên, full message capture trong tình huống này ghi nguyên văn owner messages, nên trace backend vẫn đang lưu nội dung mà privacy notice đề cập.\n- **The agreement extends to downstream telemetry stores, and the trace backend inherits the zero-retention guarantee.** — Zero-data-retention agreement giới hạn việc lưu dữ liệu thuộc phạm vi của thỏa thuận ở model provider. Trace backend của DriveSphere nhận dữ liệu do công ty tự ghi và không tự kế thừa cam kết lưu trữ của provider.\n- **The capture stays acceptable while trace access remains restricted to the on-call group and its managers.** — Giới hạn trace access giúp giảm số người có thể đọc owner messages. Các bản sao vẫn nằm trong trace backend 90 ngày, nên giới hạn người xem không đáp ứng cam kết không lưu. \n\n#### Từ khóa\n\n- **zero-data-retention agreement** — Cam kết về lưu giữ dữ liệu trong phạm vi dịch vụ của nhà cung cấp. Hệ thống ghi log do công ty vận hành có thể tạo một bản sao riêng dù nhà cung cấp tuân thủ cam kết. \n\n#### Khuyến nghị \n\nKiểm tra nội dung thực tế được ghi vào trace backend. Nếu privacy notice cam kết không lưu support messages, hãy ngừng ghi nội dung tin nhắn vào agent spans và xử lý các bản sao đã lưu theo chính sách áp dụng. \n\n#### Tài liệu tham khảo \n\n- [API and data retention — Claude Platform Docs](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#zero-data-retention-zdr)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "API and data retention — Claude Platform Docs",
    "url": "https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#zero-data-retention-zdr"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 67
 },
 {
  "no": 33,
  "id": 12602,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nEvery owner-support request sends a static instruction block and a 14,000-token reference bundle of manual and warranty content ahead of the owner message. Streaming is enabled, yet the first token arrives after four seconds and a profile attributes almost all of the delay to input processing. The team must bring time to first token under one second without changing what the reference bundle contains.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Set a cache breakpoint at the end of the reference bundle."
   },
   {
    "key": "B",
    "text": "Lower the effort level for every owner-support request."
   },
   {
    "key": "C",
    "text": "Replace the reference bundle with a short generated digest of each manual."
   },
   {
    "key": "D",
    "text": "Move owner-support requests to a smaller model tier."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Set a cache breakpoint at the end of the reference bundle.** Đặt `cache_control` trên khối cuối của reference bundle, trước tin nhắn thay đổi theo từng yêu cầu. Khi phần đầu của yêu cầu khớp với cache còn hiệu lực, Claude có thể dùng lại khối hướng dẫn và toàn bộ reference bundle mà không phải xử lý lại từ đầu. Cách này tác động trực tiếp vào input processing, nơi phát sinh gần như toàn bộ độ trễ quan sát được.\n\n#### Giải thích các phương án sai\n\n- **Lower the effort level for every owner-support request.** Effort level thấp hơn có thể giảm thời gian mô hình suy luận. Phần chậm nhất trong đề là input processing của tài liệu lặp lại, và thay đổi effort level không tạo cache cho phần đó.\n- **Replace the reference bundle with a short generated digest of each manual.** Bản tóm tắt có thể giảm số token đầu vào, nhưng việc thay tài liệu gốc bằng bản tóm tắt vi phạm yêu cầu giữ nguyên nội dung reference bundle.\n- **Move owner-support requests to a smaller model tier.** Smaller model tier có thể phản hồi nhanh hơn, nhưng nếu chỉ đổi mô hình thì reference bundle vẫn phải được xử lý lại ở mỗi yêu cầu. Nhóm cũng cần kiểm tra chất lượng câu trả lời trước khi chuyển mô hình.\n\n#### Từ khóa\n\n- **Cache breakpoint** đánh dấu khối cuối của phần đầu prompt được lưu. Trong tình huống này, phần được lưu gồm cả khối hướng dẫn và reference bundle.\n- **Time to first token** là thời gian từ lúc gửi yêu cầu đến lúc nhận token phản hồi đầu tiên. Streaming gửi token khi token đã được tạo, nên thời gian input processing vẫn ảnh hưởng đến chỉ số này.\n\n#### Khuyến nghị\n\nTheo dõi `cache_read_input_tokens` để xác nhận Claude dùng lại reference bundle. Đo time to first token cho cả yêu cầu đọc được cache và yêu cầu phải tạo cache mới để kiểm tra mục tiêu dưới một giây.\n\n#### Tài liệu tham khảo\n\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)\n- [Effort](https://platform.claude.com/docs/en/build-with-claude/effort)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Effort",
    "url": "https://platform.claude.com/docs/en/build-with-claude/effort"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 93
 },
 {
  "no": 34,
  "id": 12606,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nIn the same week, the team moved the owner-support agent to a new model version and shipped a harness release that changed how tool results are packed into each request. Since then, about 5 percent of replies after a warranty lookup tell the owner that the vehicle has no active coverage. In each of these turns, the lookup span shows active coverage. Tracing captures the full request and response body of every model call, and the team cannot yet tell whether the model or the harness causes the wrong replies.\n\nWhat should you do first?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Roll back production to the previous model version and watch whether the errors stop."
   },
   {
    "key": "B",
    "text": "Retry each failing turn through the harness and keep the reply that matches the lookup."
   },
   {
    "key": "C",
    "text": "Add a system prompt rule telling the agent to state coverage exactly as the lookup reports."
   },
   {
    "key": "D",
    "text": "Resend the recorded failing requests several times directly to the Messages API."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Resend the recorded failing requests several times directly to the Messages API.** Đối chiếu lookup span với khối `tool_result` trong request đã ghi, rồi gửi lại nguyên request nhiều lần với cùng model version và cấu hình. Gọi trực tiếp Messages API giúp loại bỏ bước đóng gói lại của harness trong lúc kiểm thử. Nếu `tool_result` bị thiếu hoặc sai, hãy điều tra harness. Nếu request truyền đúng trạng thái còn bảo hành mà phản hồi API vẫn nói ngược lại, lỗi đã xuất hiện ở đầu ra của mô hình với đầu vào đó.\n\n#### Giải thích các phương án sai\n\n- **Roll back production to the previous model version and watch whether the errors stop.** Rollback có thể giảm lỗi nếu model version mới góp phần gây lỗi. Cách này thay đổi production trước khi kiểm tra xem harness đã gửi dữ liệu gì cho mô hình, nên khó tách ảnh hưởng của từng thay đổi.\n- **Add a system prompt rule telling the agent to state coverage exactly as the lookup reports.** System prompt rule có thể giúp mô hình bám sát dữ liệu mà nó nhận được. Nếu harness bỏ mất hoặc làm sai trạng thái bảo hành khi đóng gói request, quy tắc này không thể khôi phục dữ liệu đúng.\n- **Retry each failing turn through the harness and keep the reply that matches the lookup.** Chạy lại qua harness có thể tạo ra một câu trả lời đúng, nhưng vẫn đưa cả harness và model vào cùng lượt thử. Chỉ giữ câu đúng còn che khuất tần suất lỗi.\n\n#### Từ khóa\n\n- **Lookup span** ghi lại kết quả do công cụ tra cứu trả về. Khối `tool_result` trong request cho biết kết quả nào thực sự được chuyển đến mô hình.\n- **Harness** là phần ứng dụng điều phối lượt gọi công cụ và đóng gói kết quả để gửi cho mô hình.\n\n#### Khuyến nghị\n\nDùng nhiều request đã ghi nhận lỗi vì lỗi chỉ xảy ra gián đoạn. Nếu cần kiểm tra ảnh hưởng của model version, so sánh phiên bản cũ và mới trên cùng nội dung request, giữ nguyên các thiết lập còn lại. Trong lúc kiểm thử, chỉ ghi nhận phản hồi và không thực thi các tool call mới.\n\n#### Tài liệu tham khảo\n\n- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Handle tool calls",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 97
 },
 {
  "no": 35,
  "id": 10811,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nIntermittently the owner support agent sends a reply that promises a service booking and opens no ticket. Nine failing traces and 40 passing traces cover the same reply flow. In every failing trace the warranty lookup tool timed out and the harness appended an empty tool result with no error marker. In every passing trace the tool returned within its deadline.\n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The harness masks the timeout and the model reads the empty result as a successful lookup."
   },
   {
    "key": "B",
    "text": "Non-deterministic sampling produces the divergent replies under identical prompts and tool results."
   },
   {
    "key": "C",
    "text": "The warranty lookup tool returns malformed records in the failing traces and the model misreads them."
   },
   {
    "key": "D",
    "text": "The model ignores tool results in the failing traces and answers from conversation context alone."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Harness che mất timeout là lời giải thích phù hợp nhất: cả chín failing traces đều biến lỗi thành empty tool result, còn cả 40 passing traces đều nhận kết quả đúng hạn. Vì thiếu error marker, model có thể hiểu nhầm rằng tra cứu đã hoàn tất. Đây là suy luận từ dấu vết; với Claude, ứng dụng có thể gửi tool_result với is_error đặt thành true để báo lỗi rõ ràng. \n\n#### Giải thích các phương án sai \n\n- **The model ignores tool results in the failing traces and answers from conversation context alone.** — Các failing traces chỉ cho thấy model nhận empty tool result không có error marker. Chúng không cho thấy model đã bỏ qua tool result và chỉ dựa vào conversation context.\n- **Non-deterministic sampling produces the divergent replies under identical prompts and tool results.** — Non-deterministic sampling có thể tạo câu trả lời khác nhau, nhưng tool results trong hai nhóm không giống nhau. Một nhóm có empty tool result sau timeout và nhóm kia có kết quả đúng hạn.\n- **The warranty lookup tool returns malformed records in the failing traces and the model misreads them.** — Warranty lookup tool bị timeout trong các failing traces. Harness thêm một empty tool result nên không có malformed record nào từ công cụ được ghi nhận để model đọc sai. \n\n#### Từ khóa\n\n- **error marker** — Dấu hiệu trong kết quả công cụ cho biết thao tác đã thất bại. Nó giúp mô hình phân biệt trường hợp hết thời gian chờ với trường hợp tra cứu thành công nhưng không tìm thấy dữ liệu. \n\n#### Khuyến nghị \n\nTái hiện một timeout của warranty lookup trong môi trường kiểm thử và kiểm tra tool_result. Xác nhận is_error được đặt thành true và kiểm tra cả việc tạo ticket trước khi agent gửi lời hứa đặt lịch. \n\n#### Tài liệu tham khảo \n\n- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Handle tool calls",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 64
 },
 {
  "no": 36,
  "id": 12601,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nLeadership expands the agent; it will now issue goodwill credits and schedule recall repairs from inbound owner messages. A posted credit cannot be reversed, and a scheduled repair can be changed before the visit. Reviewer capacity cannot approve every tool call, and repairs must schedule with no human in the loop. Adversarial testing shows crafted messages still steer the agent toward bad drafts.\n\nWhich guardrail stack should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A deterministic hook that blocks every credit tool and an input classifier on the scheduling flow."
   },
   {
    "key": "B",
    "text": "A sandbox for all tool execution and a human approval gate on every tool call in both flows."
   },
   {
    "key": "C",
    "text": "An input classifier on messages, a hardened system prompt, and an output review model on every draft."
   },
   {
    "key": "D",
    "text": "An input classifier, sandboxed tool execution, an approval gate on credits, and audit logs on scheduling."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **An input classifier, sandboxed tool execution, an approval gate on credits, and audit logs on scheduling.** Input classifier sàng lọc tin nhắn đến, còn sandboxed tool execution giới hạn tài nguyên và dịch vụ mà tool có thể truy cập. Approval gate yêu cầu người có thẩm quyền duyệt trước khi ghi nhận khoản credit không thể hoàn tác. Luồng đặt lịch sửa chữa vẫn chạy tự động và ghi audit logs để nhóm có thể truy vết và sửa lịch khi cần.\n\n#### Giải thích các phương án sai\n\n- **A deterministic hook that blocks every credit tool and an input classifier on the scheduling flow.** Chặn mọi credit tool ngăn việc ghi nhận khoản credit sai, nhưng cũng chặn cả các khoản hợp lệ mà doanh nghiệp muốn agent xử lý.\n- **An input classifier on messages, a hardened system prompt, and an output review model on every draft.** Các lớp này có thể giảm số bản nháp sai. Phương án vẫn thiếu bước kiểm tra bắt buộc trước khi tool ghi nhận một khoản credit không thể hoàn tác.\n- **A sandbox for all tool execution and a human approval gate on every tool call in both flows.** Cách này cho người duyệt kiểm soát mọi lượt gọi tool, nhưng vượt quá năng lực rà soát và vi phạm yêu cầu đặt lịch sửa chữa tự động.\n\n#### Từ khóa\n\n- **Approval gate** tạm dừng thao tác cho đến khi người có thẩm quyền phê duyệt. Với credit, bước kiểm tra diễn ra trước khi ghi nhận khoản tiền.\n- **Sandboxed tool execution** giới hạn những tài nguyên và dịch vụ mà tool có thể truy cập khi chạy.\n- **Audit logs** ghi lại yêu cầu, thao tác và kết quả để nhóm truy vết sau đó. Với đặt lịch, nhóm có thể dùng bản ghi để tìm và sửa lịch sai trước buổi hẹn.\n\n#### Khuyến nghị\n\nThực thi approval gate tại tool xử lý credit để tool chỉ ghi nhận đúng khoản đã được phê duyệt. Với đặt lịch tự động, kiểm tra xe đủ điều kiện recall và khung giờ còn trống trước khi đặt, rồi ghi kết quả vào audit logs.\n\n#### Tài liệu tham khảo\n\n- [Trustworthy agents in practice](https://www.anthropic.com/research/trustworthy-agents)\n- [How we contain Claude across products](https://www.anthropic.com/research/how-we-contain-claude)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Trustworthy agents in practice",
    "url": "https://www.anthropic.com/research/trustworthy-agents"
   },
   {
    "title": "How we contain Claude across products",
    "url": "https://www.anthropic.com/research/how-we-contain-claude"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 92
 },
 {
  "no": 37,
  "id": 12605,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nReply drafting for owner messages shows time to first token of 300 milliseconds and total response time of 12 seconds. A profile attributes the remaining time to output generation, with drafts averaging 1,500 tokens for answers that need three or four sentences. A teammate proposes cache breakpoints to bring total response time under four seconds.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Add the cache breakpoints across the drafting prompt."
   },
   {
    "key": "B",
    "text": "Instruct the agent to write concise replies and cap output length on the drafting route."
   },
   {
    "key": "C",
    "text": "Move drafting to a faster model tier at the same draft length."
   },
   {
    "key": "D",
    "text": "Lower the effort level on the drafting route."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Instruct the agent to write concise replies and cap output length on the drafting route.** Yêu cầu agent trả lời đủ ý trong ba hoặc bốn câu và đặt `max_tokens` cao vừa đủ để hoàn tất câu trả lời. Tạo ít token hơn giúp giảm thời gian output generation, vốn chiếm gần như toàn bộ thời gian phản hồi trong tình huống này.\n\n#### Giải thích các phương án sai\n\n- **Lower the effort level on the drafting route.** Effort level thấp hơn có thể giảm thời gian suy luận, nhưng không bảo đảm bản nháp hiển thị ngắn hơn. Dữ liệu trong đề chỉ ra vấn đề cụ thể là bản nháp dài hơn nhiều so với nhu cầu.\n- **Move drafting to a faster model tier at the same draft length.** Faster model tier có thể tạo token nhanh hơn, nhưng phương án này vẫn giữ bản nháp ở khoảng 1.500 token. Lợi ích phụ thuộc vào tốc độ thực tế của mô hình mới và nhóm cần kiểm tra lại chất lượng câu trả lời.\n- **Add the cache breakpoints across the drafting prompt.** Cache breakpoints có thể giảm thời gian xử lý phần đầu vào lặp lại. Chúng không giảm số token phải tạo sau khi token đầu tiên đã xuất hiện, là phần chiếm gần như toàn bộ độ trễ ở đây.\n\n#### Từ khóa\n\n- **Time to first token** đo thời gian đến khi nhận token đầu tiên. **Total response time** đo thời gian đến khi nhận xong toàn bộ phản hồi.\n- `max_tokens` đặt trần cho số token đầu ra. Nếu mô hình chạm trần trước khi trả lời xong, bản nháp có thể bị cắt giữa chừng.\n\n#### Khuyến nghị\n\nThử yêu cầu trả lời trong ba hoặc bốn câu trên mẫu câu hỏi đại diện. Chọn `max_tokens` đủ để giữ các chi tiết bảo hành cần thiết, rồi đo total response time và kiểm tra các lượt có `stop_reason: max_tokens` trước khi xác nhận đạt mục tiêu dưới bốn giây.\n\n#### Tài liệu tham khảo\n\n- [Effort](https://platform.claude.com/docs/en/build-with-claude/effort)\n- [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Effort",
    "url": "https://platform.claude.com/docs/en/build-with-claude/effort"
   },
   {
    "title": "Stop reasons and fallback",
    "url": "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
   },
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 96
 },
 {
  "no": 38,
  "id": 10812,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nThe owner support agent opened a service ticket against the wrong vehicle for an owner with two registered vehicles. The tool log shows open_ticket received the identifier of the first vehicle as its argument. The transcript shows the owner named the second vehicle in the latest message, while an earlier turn discussed the first vehicle. Retrieval logs show the correct warranty document for the second vehicle was retrieved.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Retrieval surfaced the wrong warranty document and misdirected the ticket."
   },
   {
    "key": "B",
    "text": "The model carried a stale vehicle reference across turns and the tool ran its arguments correctly."
   },
   {
    "key": "C",
    "text": "The harness reordered the conversation history before the final model call that chose the vehicle."
   },
   {
    "key": "D",
    "text": "The open_ticket tool resolved the vehicle identifier against the wrong owner record in the database."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Stale vehicle reference từ lượt trước là nguyên nhân có khả năng nhất. Claude đề xuất tool arguments, còn ứng dụng thực thi lời gọi. Ở đây, trước khi open_ticket chạy, mã xe thứ nhất đã xuất hiện trong đối số; ticket cũng được tạo cho chính mã đó. Trong khi đó, retrieval đã lấy được tài liệu của xe thứ hai. Điểm cần kiểm tra là bước chọn mã xe. \n\n#### Giải thích các phương án sai \n\n- **The open_ticket tool resolved the vehicle identifier against the wrong owner record in the database.** — Lỗi tra owner record trong database có thể khiến tool mở ticket cho xe khác với mã nhận được. Ở đây open_ticket nhận mã xe thứ nhất và ticket cũng được mở cho xe thứ nhất.\n- **Retrieval surfaced the wrong warranty document and misdirected the ticket.** — Warranty document không đúng có thể đưa thông tin về nhầm xe vào context. Retrieval log trong đề ghi nhận đúng tài liệu của xe thứ hai, nên giả thuyết truy xuất nhầm không khớp với log.\n- **The harness reordered the conversation history before the final model call that chose the vehicle.** — Harness đổi thứ tự các lượt có thể làm model hiểu sai lượt nào mới nhất. Log được mô tả chỉ xác nhận mã xe mà model chuyển vào tool, chưa có bằng chứng rằng harness đã đổi thứ tự conversation history. \n\n#### Từ khóa\n\n- **tool arguments** — Các giá trị agent gửi cho công cụ khi yêu cầu nó thực hiện một việc. Công cụ có thể chạy chính xác nhưng vẫn mở ticket nhầm xe nếu mã xe trong yêu cầu đã sai. \n\n#### Khuyến nghị \n\nXác định mã của chiếc xe mà chủ xe vừa nhắc đến, rồi đối chiếu với mã trong tool arguments và mã ghi trên ticket. Nếu hai mã sau trùng nhau nhưng khác mã đầu, hãy kiểm tra bước agent chọn xe trước khi gọi open_ticket. \n\n#### Tài liệu tham khảo \n\n- [Handle tool calls — Claude Platform Docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Handle tool calls — Claude Platform Docs",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 65
 },
 {
  "no": 39,
  "id": 10810,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at DriveSphere Mobility. The company operates an owner-support agent that reads vehicle manuals, warranty documents, and inbound owner messages, and can open service tickets and send responses. Inbound content is untrusted, the agent holds tool access with real side effects, and your team owns its guardrail stack and adversarial testing.\n\nThe team grades a sample of individual agent messages for helpfulness, and the average grade held steady all quarter. In the same quarter re-opened service tickets rose 40 percent. You need a live metric that moves when the agent fails to resolve owner issues.\n\nWhich metric should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A word-overlap score between agent replies and approved response templates"
   },
   {
    "key": "B",
    "text": "A retrieval precision score over the manual passages the agent cites"
   },
   {
    "key": "C",
    "text": "A conversation-level grade of issue resolution without a re-opened ticket"
   },
   {
    "key": "D",
    "text": "A message-level helpfulness grade averaged across all sampled conversations"
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Conversation-level grade đánh giá vấn đề của chủ xe có được giải quyết mà ticket không phải mở lại hay không. Theo cách Anthropic phân biệt transcript và outcome, một tin nhắn nghe hữu ích là bằng chứng về cuộc trao đổi; trạng thái ticket sau đó mới cho biết kết quả mà đội hỗ trợ muốn đo. \n\n#### Giải thích các phương án sai \n\n- **A word-overlap score between agent replies and approved response templates** — Word-overlap score đo mức trùng từ với approved response templates. Câu trả lời giống mẫu vẫn có thể để vấn đề chưa được giải quyết.\n- **A message-level helpfulness grade averaged across all sampled conversations** — Message-level helpfulness grade đo chất lượng từng tin nhắn. Lấy trung bình trên các sampled conversations vẫn không xác định vấn đề cuối cùng đã được xử lý hay ticket có mở lại hay không.\n- **A retrieval precision score over the manual passages the agent cites** — Retrieval precision đánh giá mức liên quan của manual passages được trích dẫn. Đoạn trích phù hợp vẫn không cho biết dịch vụ đã giải quyết xong vấn đề của chủ xe hay chưa. \n\n#### Từ khóa\n\n- **conversation-level grade** — Điểm đánh giá dựa trên kết quả của cả cuộc trao đổi. Một lời nhắn có thể hữu ích ngay lúc gửi dù sau đó chủ xe vẫn phải mở lại yêu cầu hỗ trợ. \n\n#### Khuyến nghị \n\nLiên kết mỗi cuộc trao đổi trong mẫu với ticket tương ứng. Kiểm tra vấn đề đã được giải quyết và ticket có mở lại trong cùng khoảng theo dõi hay không, rồi mới chấm kết quả. \n\n#### Tài liệu tham khảo \n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 63
 },
 {
  "no": 40,
  "id": 10768,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nA contractor proposes rebuilding the concierge agent as a supervisor with four parallel subagents, one for each tool category. The current single agent with the full toolset answers a routine property question in four seconds. Traffic analysis shows that nine of ten guest requests resolve through one or two dependent tool calls.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Route each guest request to a dedicated subagent through a trained request classifier."
   },
   {
    "key": "B",
    "text": "Stay with the single agent and reserve parallel subagents for requests with independent subtasks."
   },
   {
    "key": "C",
    "text": "Adopt the supervisor design with four parallel subagents for every guest request."
   },
   {
    "key": "D",
    "text": "Split the toolset across two sequential agents that hand each request between them."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Giữ single agent có đủ công cụ và dành parallel subagents cho yêu cầu có independent subtasks. Chín trong mười yêu cầu chỉ cần một hoặc hai dependent tool calls. Nếu tool call sau cần kết quả trước, việc chia sang nhiều subagents vẫn giữ nguyên thứ tự chờ và thêm bước phối hợp. \n\n#### Giải thích các phương án sai \n\n- **Route each guest request to a dedicated subagent through a trained request classifier.** — Trained request classifier chọn dedicated subagent cho từng yêu cầu. Với yêu cầu cần công cụ thuộc nhiều nhóm, bước phân loại không giải quyết được việc một công cụ phải đợi kết quả của công cụ khác.\n- **Split the toolset across two sequential agents that hand each request between them.** — Hai sequential agents có thể chia nhau quản lý công cụ. Mỗi yêu cầu phải qua thêm một lần bàn giao, trong khi dependent tool calls vẫn cần thực hiện theo đúng thứ tự.\n- **Adopt the supervisor design with four parallel subagents for every guest request.** — Supervisor với bốn parallel subagents có thể chạy đồng thời công việc độc lập. Áp dụng cho mọi yêu cầu sẽ thêm bước điều phối cả khi kết quả tool call trước là điều kiện để bắt đầu tool call sau. \n\n#### Từ khóa\n\n- **dependent tool calls** — Tool call sau dùng kết quả từ tool call trước, vì vậy phải đợi kết quả đó.\n- **independent subtasks** — Các phần việc không cần kết quả của nhau và có thể bắt đầu cùng lúc. \n\n#### Khuyến nghị \n\nĐọc trace để xác định bước nào cần kết quả của bước trước. Giữ single agent khi các bước phụ thuộc nhau. Nếu trace có independent subtasks, thử parallel subagents và đo thời gian phản hồi cùng chi phí trước khi áp dụng rộng. \n\n#### Tài liệu tham khảo \n\n- [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents#workflow-parallelization)\n- [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents#workflow-prompt-chaining)\n- [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents#workflow-routing)\n- [Parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use#execution-semantics)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Building effective AI agents",
    "url": "https://www.anthropic.com/research/building-effective-agents#workflow-parallelization"
   },
   {
    "title": "Building effective AI agents",
    "url": "https://www.anthropic.com/research/building-effective-agents#workflow-prompt-chaining"
   },
   {
    "title": "Building effective AI agents",
    "url": "https://www.anthropic.com/research/building-effective-agents#workflow-routing"
   },
   {
    "title": "Parallel tool use",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use#execution-semantics"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 22
 },
 {
  "no": 41,
  "id": 10769,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nA guest request for an evening plan triggers three tool calls: a restaurant lookup, a spa availability check, and a weather lookup. A trace shows the integration runs the calls one after another, and each call takes one second of external wait. The tool phase contributes three seconds of a four-second response, and none of the lookups reads the output of another.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Execute the calls concurrently and return all three results in one user message."
   },
   {
    "key": "B",
    "text": "Merge the three lookups into one aggregate tool with a combined payload."
   },
   {
    "key": "C",
    "text": "Add a cache breakpoint ahead of the property configuration block."
   },
   {
    "key": "D",
    "text": "Execute the calls concurrently and return each result in its own user message."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Chạy đồng thời ba tool calls độc lập và gửi cả ba kết quả trong cùng user message kế tiếp. Mỗi lượt tra cứu chờ một giây, nên khi các lượt chờ trùng nhau, thời gian chờ bên ngoài có thể giảm từ ba giây xuống khoảng một giây nếu chưa tính chi phí điều phối. Mỗi tool_result dùng tool_use_id để ghép với tool call tương ứng. \n\n#### Giải thích các phương án sai \n\n- **Execute the calls concurrently and return each result in its own user message.** — Chạy đồng thời giúp các lượt chờ trùng nhau. Gửi mỗi tool_result trong một user message riêng vi phạm quy tắc của Claude Messages API về kết quả cho các tool calls trong cùng assistant turn.\n- **Merge the three lookups into one aggregate tool with a combined payload.** — Aggregate tool có thể gom ba đầu vào trong combined payload. Nếu code bên trong vẫn gọi lần lượt, thời gian chờ bên ngoài vẫn cộng dồn.\n- **Add a cache breakpoint ahead of the property configuration block.** — Cache breakpoint có thể giảm thời gian xử lý prompt khi tìm thấy prefix trong cache. Các lượt tra cứu bên ngoài vẫn chạy lần lượt nếu ứng dụng giữ cách thực thi hiện tại. \n\n#### Từ khóa\n\n- **parallel tool use** — Ứng dụng có thể chạy đồng thời các tool calls độc lập, kể cả khi chúng được Claude gửi trong cùng assistant turn.\n- **tool_use_id** — Mã liên kết mỗi tool_result với tool_use block đã yêu cầu thao tác đó. \n\n#### Khuyến nghị \n\nChạy đồng thời khi các lượt tra cứu không dùng kết quả của nhau. Với các tool calls từ cùng assistant turn, gửi đủ các tool_result blocks trong user message kế tiếp. Nếu lượt nào thất bại, gửi tool_result có is_error: true cho lượt đó. \n\n#### Tài liệu tham khảo \n\n- [Parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use#execution-semantics)\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#how-prompt-caching-works)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Parallel tool use",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use#execution-semantics"
   },
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching#how-prompt-caching-works"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 23
 },
 {
  "no": 42,
  "id": 10766,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nA weekly review of 200 sampled traces surfaces four traces where the concierge confirms a housekeeping request that the housekeeping tool rejected. One teammate wants an immediate rewrite of the shared platform prompt; another calls the four traces incidental. You need to establish whether the pattern is systemic before anyone changes the fleet.\n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Query all stored traces for the rejection-then-confirmation signature and measure its rate for each property."
   },
   {
    "key": "B",
    "text": "Rewrite the shared platform prompt now and watch next week's sample for the pattern."
   },
   {
    "key": "C",
    "text": "Add the four traces to the regression eval suite and rely on the next scheduled run."
   },
   {
    "key": "D",
    "text": "Log the four traces as known issues and revisit them if the pattern repeats in next week's sample."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Truy vấn toàn bộ stored traces để tìm rejection-then-confirmation signature và tính tỷ lệ riêng theo property. Bốn trường hợp trong 200 sampled traces cho thấy lỗi có xảy ra nhưng chưa cho biết lỗi tập trung ở đâu. Đối chiếu tool result với lời xác nhận sau đó trong cùng trace để đo mức độ lặp lại trước khi thay đổi shared platform prompt. \n\n#### Giải thích các phương án sai \n\n- **Rewrite the shared platform prompt now and watch next week's sample for the pattern.** — Viết lại shared platform prompt ngay làm thay đổi hành vi trên toàn fleet trước khi có baseline theo property. Mẫu tuần tới sẽ phản ánh hệ thống đã đổi và khó xác định lỗi ban đầu phân bố ở đâu.\n- **Add the four traces to the regression eval suite and rely on the next scheduled run.** — Đưa bốn trace vào regression eval suite giúp kiểm tra xem bản sửa có xử lý đúng các trường hợp đã biết hay không. Lần chạy eval kế tiếp không đo tần suất của lỗi trong production traces hiện có.\n- **Log the four traces as known issues and revisit them if the pattern repeats in next week's sample.** — Ghi nhận bốn trường hợp giúp nhóm giữ lại thông tin để điều tra. Chờ mẫu tuần sau có thể bỏ lỡ một lỗi hiếm dù stored traces đã có thể cho thấy lỗi lặp lại ở đâu. \n\n#### Từ khóa\n\n- **rejection-then-confirmation signature** — Chuỗi sự kiện trong đó housekeeping tool từ chối và concierge sau đó vẫn báo thành công cho cùng yêu cầu.\n- **production traces** — Bản ghi các bước diễn ra trong phiên thật, có thể dùng để đối chiếu lời trả lời với tool result trước đó. \n\n#### Khuyến nghị \n\nĐếm số trace chứa signature trên tổng số trace có dùng housekeeping tool ở mỗi property trong cùng kỳ. Kiểm tra một số kết quả khớp để xác nhận không có lần gọi lại thành công ngay trước lời xác nhận. \n\n#### Tài liệu tham khảo \n\n- [Inspect sessions and track usage](https://platform.claude.com/docs/en/managed-agents/session-observability#inspect-a-session-in-the-console)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents)\n- [Building strong safety evaluations](https://www.anthropic.com/research/building-strong-safety-evaluations#report)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Inspect sessions and track usage",
    "url": "https://platform.claude.com/docs/en/managed-agents/session-observability#inspect-a-session-in-the-console"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents"
   },
   {
    "title": "Building strong safety evaluations",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations#report"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 20
 },
 {
  "no": 43,
  "id": 12592,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nAll concierge instances in Lisbon, Osaka, and Vancouver authenticate through one federation rule that targets a single shared service account. During an incident review, the organization audit log shows the actions but cannot show which property ran the responsible instance. The platform team must restore attribution without adding any static credential.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Create one service account for each property and target it from a matching federation rule."
   },
   {
    "key": "B",
    "text": "Route the traffic of each property through a regional proxy that stamps outbound requests."
   },
   {
    "key": "C",
    "text": "Add the property name to each request as a metadata field and join it to the audit log."
   },
   {
    "key": "D",
    "text": "Issue a scoped static API key to each property and log the key identifier on each action."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Create one service account for each property and target it from a matching federation rule.** Tạo service account riêng cho Lisbon, Osaka và Vancouver. Cấu hình mỗi federation rule để chỉ chấp nhận token có claim đã xác minh của workload thuộc cơ sở tương ứng. Claude API cấp access token ngắn hạn gắn với service account đó, giúp nhóm xác định cơ sở thực hiện hành động dựa trên danh tính trong organization audit log.\n\n#### Giải thích các phương án sai\n\n- **Route the traffic of each property through a regional proxy that stamps outbound requests.** Regional proxy có thể gắn thông tin nguồn vào outbound requests để đối chiếu khi điều tra. Nếu cả ba cơ sở vẫn xác thực bằng cùng một service account, dấu do proxy thêm vào không thay đổi danh tính đã xác thực mà organization audit log ghi nhận.\n- **Issue a scoped static API key to each property and log the key identifier on each action.** Key identifier riêng có thể giúp phân biệt các cơ sở. Tuy nhiên, scoped static API key vẫn là static credential, nên phương án này vi phạm yêu cầu của đề bài.\n- **Add the property name to each request as a metadata field and join it to the audit log.** Metadata field có thể hỗ trợ đối chiếu log, nhưng tên cơ sở do ứng dụng gửi có thể bị gắn sai. Organization audit log vẫn ghi nhận cùng một service account cho cả ba cơ sở.\n\n#### Từ khóa\n\n- **Service account** là danh tính của ứng dụng hoặc workload. Dùng một service account cho mỗi cơ sở giúp phân biệt các hành động theo cơ sở.\n- **Federation rule** kiểm tra thông tin trong token do identity provider đáng tin cậy ký. Nếu token đáp ứng điều kiện, Claude API cấp access token ngắn hạn cho service account đích.\n\n#### Khuyến nghị\n\nRàng buộc từng federation rule với claim nhận diện workload của đúng cơ sở. Sau khi chuyển đổi, thực hiện một hành động thử từ từng cơ sở và xác nhận organization audit log ghi đúng service account tương ứng.\n\n#### Tài liệu tham khảo\n\n- [Workload Identity Federation](https://platform.claude.com/docs/en/manage-claude/workload-identity-federation)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Workload Identity Federation",
    "url": "https://platform.claude.com/docs/en/manage-claude/workload-identity-federation"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 83
 },
 {
  "no": 44,
  "id": 10763,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nAn auditor traces one unauthorized housekeeping schedule change through the concierge stack. The platform audit shows the Vancouver instance identity on the tool call, and the MCP server log shows the matching request. The housekeeping database records the write from a single database account that every property MCP server shares. The final write must become attributable to the acting workload.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Give each property MCP server its own database credential and record the account on every write"
   },
   {
    "key": "B",
    "text": "Correlate database writes to tool calls with request timestamps during incident reviews"
   },
   {
    "key": "C",
    "text": "Record the property name in a comment column on each housekeeping write"
   },
   {
    "key": "D",
    "text": "Enable verbose request logging on each MCP server and retain the logs for one year"
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Cấp database credential riêng cho từng property MCP server và ghi nhận database account đã xác thực trên mỗi lần ghi. Trong tình huống này, platform audit và MCP server log đã xác định được yêu cầu Vancouver. Tách account ở bước cuối giúp bản ghi của database cũng xác định được property MCP server thực hiện thao tác. \n\n#### Giải thích các phương án sai \n\n- **Record the property name in a comment column on each housekeeping write** — Comment column lưu tên property do ứng dụng gửi kèm để hỗ trợ tra cứu. Database vẫn xác thực mọi thao tác ghi bằng cùng một account nên tên đó không chứng minh server nào đã ghi.\n- **Correlate database writes to tool calls with request timestamps during incident reviews** — Request timestamps giúp khoanh vùng thao tác ghi có thể khớp với tool call khi điều tra. Chúng có thể trùng khi nhiều yêu cầu chạy gần nhau và không đổi database account đứng tên thao tác ghi.\n- **Enable verbose request logging on each MCP server and retain the logs for one year** — Verbose request logging trong một năm giữ thêm chi tiết ở MCP server để điều tra. Database vẫn chỉ ghi nhận shared database account ở bước cuối. \n\n#### Từ khóa\n\n- **database credential** — Thông tin đăng nhập để database xác thực account của MCP server trước khi thực hiện thao tác ghi.\n- **acting workload** — Dịch vụ thực hiện thao tác được kiểm toán. Ở bước ghi dữ liệu trong tình huống này, đó là property MCP server. \n\n#### Khuyến nghị \n\nKiểm tra rằng hai property MCP servers khác nhau tạo bản ghi với database account khác nhau. Nếu cần truy ngược đến agent instance, ghi cùng request ID xuyên suốt platform audit, MCP server log và bản ghi thao tác ở database. \n\n#### Tài liệu tham khảo \n\n- [Agent identity and credentials](https://platform.claude.com/docs/en/managed-agents/self-hosted/agent-identity#agent-identity)\n- [Managed Agents tutorial: production setup](https://platform.claude.com/cookbook/managed-agents-cma-operate-in-production)\n- [OpenTelemetry tracing for the Claude API](https://platform.claude.com/docs/en/manage-claude/opentelemetry#example-traces-and-how-to-read-them)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Agent identity and credentials",
    "url": "https://platform.claude.com/docs/en/managed-agents/self-hosted/agent-identity#agent-identity"
   },
   {
    "title": "Managed Agents tutorial: production setup",
    "url": "https://platform.claude.com/cookbook/managed-agents-cma-operate-in-production"
   },
   {
    "title": "OpenTelemetry tracing for the Claude API",
    "url": "https://platform.claude.com/docs/en/manage-claude/opentelemetry#example-traces-and-how-to-read-them"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 17
 },
 {
  "no": 45,
  "id": 10764,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nCompliance requires a complete audit trail of every booking and housekeeping tool call the concierge makes, attributed to the acting agent instance. A teammate proposes the organization administrative audit feed as the only record source.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Enable the administrative audit feed for every workspace and treat it as the tool-call record"
   },
   {
    "key": "B",
    "text": "Log each tool call with the agent identity in the concierge platform audit pipeline"
   },
   {
    "key": "C",
    "text": "Reconstruct tool activity each day from the organization usage and cost reports"
   },
   {
    "key": "D",
    "text": "Extend the administrative feed retention window and query it for tool-call events"
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Ghi mỗi tool call cùng danh tính agent vào concierge platform audit pipeline. Trong hệ thống này, ghi sự kiện tại nơi concierge thực hiện hoặc điều phối tool call sẽ gắn được lần gọi booking hoặc housekeeping với agent instance cụ thể, kể cả khi tool trả lỗi. Administrative audit feed phục vụ việc theo dõi sự kiện quản trị và không được giả định là nguồn có đủ các lần gọi đó. \n\n#### Giải thích các phương án sai \n\n- **Enable the administrative audit feed for every workspace and treat it as the tool-call record** — Bật administrative audit feed cho mọi workspace mở rộng phạm vi workspace có dữ liệu quản trị. Cách này không tự thêm sự kiện tool call kèm danh tính agent instance.\n- **Reconstruct tool activity each day from the organization usage and cost reports** — Usage and cost reports cho biết tổng mức sử dụng và chi phí của từng nhóm trong kỳ. Các số tổng hợp không cho biết tool nào đã được gọi trong từng lần và agent instance nào đã gọi.\n- **Extend the administrative feed retention window and query it for tool-call events** — Kéo dài retention window giúp giữ lâu hơn những sự kiện administrative audit feed đã ghi. Cách này không tạo thêm sự kiện cho các tool call nằm ngoài phạm vi của feed. \n\n#### Từ khóa\n\n- **administrative audit feed** — Nguồn ghi các sự kiện thuộc phạm vi quản trị của tổ chức. Phạm vi đó cần được kiểm tra riêng với yêu cầu ghi tool call.\n- **agent instance** — Thực thể đang chạy đã phát sinh tool call, được nhận diện bằng ID mà platform ghi cho lần gọi đó. \n\n#### Khuyến nghị \n\nGhi agent instance ID, tool name, call ID và outcome cho mỗi lần gọi. Kiểm tra bằng cả lần gọi thành công và lần gọi thất bại qua booking và housekeeping tools để xác nhận dữ liệu bao phủ cả hai đường gọi. \n\n#### Tài liệu tham khảo \n\n- [Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api#compliance-api-versus-related-features)\n- [OpenTelemetry tracing for the Claude API](https://platform.claude.com/docs/en/manage-claude/opentelemetry#example-traces-and-how-to-read-them)\n- [Usage and Cost API](https://platform.claude.com/docs/en/manage-claude/usage-cost-api)\n- [Inspect sessions and track usage](https://platform.claude.com/docs/en/managed-agents/session-observability#inspect-a-session-in-the-console)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Compliance API",
    "url": "https://platform.claude.com/docs/en/manage-claude/compliance-api#compliance-api-versus-related-features"
   },
   {
    "title": "OpenTelemetry tracing for the Claude API",
    "url": "https://platform.claude.com/docs/en/manage-claude/opentelemetry#example-traces-and-how-to-read-them"
   },
   {
    "title": "Usage and Cost API",
    "url": "https://platform.claude.com/docs/en/manage-claude/usage-cost-api"
   },
   {
    "title": "Inspect sessions and track usage",
    "url": "https://platform.claude.com/docs/en/managed-agents/session-observability#inspect-a-session-in-the-console"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 18
 },
 {
  "no": 46,
  "id": 12588,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nConcierge conversations with long-stay guests reach 25 turns. The integration caches the system prompt and tool definitions with one breakpoint and resends the full conversation on every turn. Time to first token grows with each turn and reaches six seconds by turn 20. Late-turn responses must start within two seconds, and the team must keep the full conversation available to the model.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Summarize earlier turns into a rolling digest that replaces them in the request."
   },
   {
    "key": "B",
    "text": "Move a cache breakpoint forward each turn to the end of the latest exchange."
   },
   {
    "key": "C",
    "text": "Add a second breakpoint that covers the static guest profile block."
   },
   {
    "key": "D",
    "text": "Move the tool definitions after the conversation history in the request."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Move a cache breakpoint forward each turn to the end of the latest exchange.** Giữ toàn bộ lịch sử hội thoại trong mỗi yêu cầu và đặt cache breakpoint ở khối cuối của tin nhắn mới nhất đã có trong yêu cầu. Khi phần đầu của yêu cầu vẫn khớp với nội dung đã lưu và cache còn hiệu lực, Claude có thể dùng lại phần lịch sử đó và chỉ xử lý mới phần được nối thêm. Điều này giúp giảm time to first token mà vẫn giữ đầy đủ chi tiết hội thoại cho mô hình.\n\n#### Giải thích các phương án sai\n\n- **Add a second breakpoint that covers the static guest profile block.** Điểm này giúp dùng lại static guest profile block. Lịch sử hội thoại vẫn dài thêm sau điểm đó và tiếp tục phải được xử lý lại ở mỗi lượt.\n- **Summarize earlier turns into a rolling digest that replaces them in the request.** Rolling digest giúp rút ngắn yêu cầu, nhưng các lượt gốc bị thay bằng bản tóm tắt. Mô hình sẽ thiếu những chi tiết bị lược bỏ, trái với yêu cầu giữ toàn bộ hội thoại.\n- **Move the tool definitions after the conversation history in the request.** Claude API xây dựng cache prefix theo thứ tự `tools`, `system`, rồi `messages`. Đổi vị trí các trường trong JSON không đổi thứ tự này hoặc đưa lịch sử hội thoại vào cache.\n\n#### Từ khóa\n\n- **Cache breakpoint** đánh dấu khối cuối của phần đầu yêu cầu được lưu. Ở lượt sau, Claude có thể dùng lại phần đã lưu nếu nội dung vẫn khớp và cache còn hiệu lực.\n- **Time to first token** là thời gian từ lúc gửi yêu cầu đến lúc nhận token đầu tiên. Đây là chỉ số cần đo để xác nhận phản hồi ở các lượt cuối bắt đầu trong hai giây.\n\n#### Khuyến nghị\n\nĐo time to first token và `cache_read_input_tokens` ở các lượt cuối tại từng khu vực. Nếu ít lượt đọc được cache, kiểm tra cache lifetime và xem khối từng được đánh dấu ở lượt trước có còn nằm trong cửa sổ tìm lại của cache breakpoint mới hay không.\n\n#### Tài liệu tham khảo\n\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 79
 },
 {
  "no": 47,
  "id": 12590,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nGuests in Vancouver report slow concierge replies, yet fleet-wide mean latency held steady across the month. You read ten randomly sampled Vancouver traces, and each one completes within the regional latency budget. The complaints continue, and the platform team asks you to isolate the slowdown in the trace data.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Alert on every trace that exceeds the latency budget anywhere in the fleet."
   },
   {
    "key": "B",
    "text": "Add client-side timing to the guest app and wait for the next complaint."
   },
   {
    "key": "C",
    "text": "Segment high-percentile latency by property and by tool-call sequence, then compare the segments."
   },
   {
    "key": "D",
    "text": "Read a larger random sample of Vancouver traces until a slow trace appears."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Segment high-percentile latency by property and by tool-call sequence, then compare the segments.** Nhóm trace theo cơ sở và chuỗi gọi công cụ, rồi so sánh p95 hoặc p99 trong cùng khoảng thời gian. Nếu một chuỗi ở Vancouver có độ trễ cao hơn cùng chuỗi ở các cơ sở khác, hãy xem thời lượng từng bước trong các trace chậm để khoanh vùng điểm nghẽn.\n\n#### Giải thích các phương án sai\n\n- **Alert on every trace that exceeds the latency budget anywhere in the fleet.** Cảnh báo cho biết từng lần vượt latency budget. Cảnh báo trên toàn hệ thống có thể tạo nhiều nhiễu và vẫn cần phân nhóm trace để biết trường hợp chậm tập trung ở đâu.\n- **Add client-side timing to the guest app and wait for the next complaint.** Client-side timing có thể đo thời gian chờ thực tế của khách, kể cả phần do mạng hoặc ứng dụng. Chờ khiếu nại tiếp theo làm chậm việc khoanh vùng vấn đề bằng trace data hiện có.\n- **Read a larger random sample of Vancouver traces until a slow trace appears.** Mẫu lớn hơn tăng khả năng gặp một trace chậm. Một trường hợp đơn lẻ có thể gợi ý bước cần xem, nhưng chưa cho biết độ trễ có tập trung ở một tool-call sequence hay không.\n\n#### Từ khóa\n\n- **High-percentile latency** cho thấy các yêu cầu ở nhóm chậm mất bao lâu. Ví dụ, p95 là mức thời gian mà khoảng 95% yêu cầu trong nhóm hoàn thành bằng hoặc nhanh hơn.\n- **Tool-call sequence** là thứ tự các công cụ được gọi trong một yêu cầu. So sánh cùng tool-call sequence giữa các cơ sở giúp xác định liệu độ trễ có tập trung ở một cơ sở cụ thể hay không.\n\n#### Khuyến nghị\n\nKiểm tra số lượng trace trong mỗi nhóm trước khi diễn giải p95 hoặc p99. Khi tìm thấy một nhóm chậm có đủ dữ liệu, xem thời lượng từng lần gọi công cụ trong các trace chậm để xác định bước cần điều tra tiếp.\n\n#### Tài liệu tham khảo\n\n- [Claude Certified Developer – Professional Exam Guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf#page=6)\n- [Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/#worrying-about-your-tail-or-instrumentation-and-performance)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Claude Certified Developer – Professional Exam Guide",
    "url": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf#page=6"
   },
   {
    "title": "Monitoring Distributed Systems",
    "url": "https://sre.google/sre-book/monitoring-distributed-systems/#worrying-about-your-tail-or-instrumentation-and-performance"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 81
 },
 {
  "no": 48,
  "id": 10767,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nOne concierge route serves short questions about hours and amenities alongside complex itinerary planning across the three properties. A fixed configuration applies the same deep reasoning to every request, and hours questions wait behind reasoning depth they do not need. The platform team at Horizon Crest Hospitality wants short requests answered quickly while itinerary planning keeps its full reasoning depth on the same route.\n\nWhich approach should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Adaptive thinking that scales reasoning depth to the demands of each request"
   },
   {
    "key": "B",
    "text": "One lower fixed effort level applied to the whole route"
   },
   {
    "key": "C",
    "text": "A shorter system prompt for the hours and amenities questions"
   },
   {
    "key": "D",
    "text": "A trained classifier that routes short requests to a smaller model tier"
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Dùng adaptive thinking để Claude tự chọn độ sâu suy luận cho từng yêu cầu trên cùng một route. Câu hỏi đơn giản về giờ mở cửa có thể được trả lời trực tiếp, còn yêu cầu lập lịch trình nhiều bước vẫn có thể dùng suy luận sâu khi cần. \n\n#### Giải thích các phương án sai \n\n- **A shorter system prompt for the hours and amenities questions** — System prompt ngắn hơn giảm lượng văn bản đầu vào. Việc rút ngắn riêng phần đó không giúp cấu hình suy luận cố định trong đề tự điều chỉnh theo độ khó của từng yêu cầu.\n- **One lower fixed effort level applied to the whole route** — Một effort level cố định thấp hơn đặt mức hướng dẫn thấp hơn cho cả route. Cách đó có thể giảm suy luận cả ở yêu cầu lập lịch trình vốn cần nhiều bước để trả lời tốt.\n- **A trained classifier that routes short requests to a smaller model tier** — Trained classifier có thể chuyển yêu cầu ngắn sang smaller model tier và vẫn dùng cùng một endpoint. Cách này đòi hỏi thêm logic phân loại và vận hành thêm một model. Nếu model hiện tại hỗ trợ adaptive thinking, route có thể thay đổi độ sâu suy luận ngay trong model đó. \n\n#### Từ khóa\n\n- **adaptive thinking** — Claude đánh giá từng yêu cầu để quyết định có cần suy luận thêm hay không và cần đến mức nào.\n- **effort** — Tham số hướng dẫn Claude suy luận thường xuyên và sâu đến mức nào. Claude vẫn đánh giá độ khó của từng yêu cầu. \n\n#### Khuyến nghị \n\nNếu model trên route hỗ trợ adaptive thinking, dùng các câu hỏi giờ mở cửa và yêu cầu lập lịch trình đại diện để chọn effort. Chỉ triển khai khi câu hỏi ngắn đáp ứng mục tiêu thời gian phản hồi và lịch trình vẫn đạt yêu cầu chất lượng. \n\n#### Tài liệu tham khảo \n\n- [Steering thinking](https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost#how-claude-determines-when-to-think)\n- [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents#workflow-routing)\n- [Steering thinking](https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost#verify-steering-on-your-workload)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Steering thinking",
    "url": "https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost#how-claude-determines-when-to-think"
   },
   {
    "title": "Building effective AI agents",
    "url": "https://www.anthropic.com/research/building-effective-agents#workflow-routing"
   },
   {
    "title": "Steering thinking",
    "url": "https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost#verify-steering-on-your-workload"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 21
 },
 {
  "no": 49,
  "id": 12589,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nThe concierge agent delegates late-checkout coordination to a housekeeping subagent that starts every run with a fresh context and holds housekeeping tools only, with no booking-tool access. In Vancouver the subagent asked a guest for the room number and checkout date, although the concierge already read both from the booking tool. A trace review shows the delegation prompt contains one sentence: \"Arrange a late checkout for this guest.\"\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Move the housekeeping tools into the concierge agent and retire the subagent."
   },
   {
    "key": "B",
    "text": "Grant the subagent read access to the full concierge conversation history."
   },
   {
    "key": "C",
    "text": "Instruct the subagent to look up missing reservation details before asking the guest."
   },
   {
    "key": "D",
    "text": "Write the room number and the checkout date into the delegation prompt."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Write the room number and the checkout date into the delegation prompt.** Housekeeping subagent bắt đầu mỗi lượt chạy với fresh context. Concierge agent cần ghi số phòng và ngày trả phòng đã lấy từ booking tool vào delegation prompt để subagent biết yêu cầu late checkout áp dụng cho phòng nào và ngày nào.\n\n#### Giải thích các phương án sai\n\n- **Grant the subagent read access to the full concierge conversation history.** Quyền đọc toàn bộ lịch sử có thể cung cấp thêm ngữ cảnh, nhưng mở rộng quyền truy cập vượt quá hai thông tin cần cho tác vụ. Ghi hai giá trị vào delegation prompt cũng giúp subagent biết chính xác thông tin nào cần dùng.\n- **Instruct the subagent to look up missing reservation details before asking the guest.** Hướng dẫn này chỉ hữu ích nếu subagent có cách tra cứu dữ liệu đặt phòng. Trong tình huống này, subagent chỉ có housekeeping tools và không có quyền dùng booking tool.\n- **Move the housekeeping tools into the concierge agent and retire the subagent.** Concierge agent có thể tự xử lý yêu cầu nếu được cấp thêm công cụ. Cách này thay đổi cách phân công và mở rộng bộ công cụ của concierge agent, trong khi nguyên nhân quan sát được là delegation prompt thiếu hai thông tin đã có sẵn.\n\n#### Từ khóa\n\n- **Fresh context** nghĩa là subagent bắt đầu lượt chạy mới mà không tự nhận lịch sử hội thoại hoặc kết quả từ booking tool của concierge agent.\n- **Delegation prompt** là nội dung concierge agent gửi khi giao việc. Nó cần nêu mục tiêu và dữ liệu mà subagent cần để thực hiện tác vụ bằng các công cụ được cấp.\n\n#### Khuyến nghị\n\nYêu cầu concierge agent điền số phòng và ngày trả phòng vào delegation prompt trước khi giao việc. Nếu thiếu một trong hai, hãy để concierge agent tra cứu bằng booking tool trước khi hỏi lại khách.\n\n#### Tài liệu tham khảo\n\n- [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)\n- [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Subagents in the SDK",
    "url": "https://code.claude.com/docs/en/agent-sdk/subagents"
   },
   {
    "title": "How we built our multi-agent research system",
    "url": "https://www.anthropic.com/research/multi-agent-research-system"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 80
 },
 {
  "no": 50,
  "id": 12591,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nThe gate runs 40 agentic booking tasks, each a multi-step concierge booking that the agent completes with tools. Each task runs once, and any failure blocks the merge. The same commit alternates between passing and failing across runs, so engineers rerun the pipeline until it passes. A tool-selection regression shipped last week after two failed runs and one passing rerun.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Run five trials for each task and gate on the aggregate pass rate."
   },
   {
    "key": "B",
    "text": "Allow three task failures in each run before the gate blocks."
   },
   {
    "key": "C",
    "text": "Quarantine the alternating tasks and gate on the stable remainder."
   },
   {
    "key": "D",
    "text": "Replace the agentic booking tasks with deterministic string-match checks on the final confirmation messages."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Run five trials for each task and gate on the aggregate pass rate.** Chạy mỗi tác vụ năm lần từ cùng trạng thái ban đầu và tính tỷ lệ đạt trên toàn bộ 200 lượt thử. Với cách này, một lần chọn đúng công cụ không xóa các lần chọn sai, và merge gate có thêm dữ liệu để đánh giá mức độ ổn định của agent.\n\n#### Giải thích các phương án sai\n\n- **Replace the agentic booking tasks with deterministic string-match checks on the final confirmation messages.** Kiểm tra chuỗi ký tự cho biết tin nhắn xác nhận có chứa nội dung mong đợi hay không. Agent vẫn có thể gửi đúng câu xác nhận dù gọi sai công cụ hoặc chưa tạo lượt đặt phòng.\n- **Allow three task failures in each run before the gate blocks.** Cho phép một số lỗi có thể giảm số lần merge bị chặn. Tuy nhiên, mỗi tác vụ vẫn chỉ chạy một lần, nên lỗi chọn công cụ lặp lại ở một vài tác vụ có thể lọt qua trong số lỗi được phép.\n- **Quarantine the alternating tasks and gate on the stable remainder.** Loại các tác vụ lúc đạt lúc trượt có thể làm kết quả của merge gate ổn định hơn. Cách này cũng loại khỏi quyết định merge những tác vụ có thể phát hiện lỗi chọn công cụ xảy ra gián đoạn.\n\n#### Từ khóa\n\n- **Trial** là một lượt thực hiện trọn vẹn một tác vụ. Chẳng hạn, đạt 3 trong 5 lượt cho thấy tác vụ đó chưa thành công ổn định.\n- **Aggregate pass rate** là số lượt thử đạt chia cho tổng số lượt thử. Merge gate so sánh tỷ lệ này với ngưỡng đã định để quyết định có cho phép merge hay không.\n\n#### Khuyến nghị\n\nĐặt ngưỡng aggregate pass rate dựa trên kết quả của phiên bản đang hoạt động tốt. Kiểm tra cả kết quả theo từng tác vụ và xác minh lượt đặt phòng thực sự được tạo trong môi trường thử nghiệm, vì tỷ lệ chung cao vẫn có thể che khuất lỗi ở một tác vụ quan trọng.\n\n#### Tài liệu tham khảo\n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 82
 },
 {
  "no": 51,
  "id": 12593,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nThe offline gate scores each concierge answer for groundedness against its retrieved context. A release passes at 96 percent groundedness, yet guests in Lisbon receive answers describing amenities at the Osaka property. Retrieval logs for the failing answers show documents from the wrong property in the context.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The groundedness judge is miscalibrated and labels unsupported amenity claims as supported."
   },
   {
    "key": "B",
    "text": "The failing answers sit inside the four percent of answers the gate already flags as ungrounded."
   },
   {
    "key": "C",
    "text": "The suite needs end-to-end correctness scoring instead of the component metrics."
   },
   {
    "key": "D",
    "text": "The gate measures faithfulness to retrieved context, not whether retrieval chose the correct documents."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **The gate measures faithfulness to retrieved context, not whether retrieval chose the correct documents.** Offline gate kiểm tra các thông tin trong câu trả lời có được tài liệu trong retrieved context hỗ trợ hay không. Nếu retrieval đưa tài liệu Osaka vào context, câu trả lời dựa đúng vào tài liệu đó vẫn có thể đạt điểm groundedness cao dù cung cấp sai thông tin cho khách ở Lisbon.\n\n#### Giải thích các phương án sai\n\n- **The failing answers sit inside the four percent of answers the gate already flags as ungrounded.** Điểm tổng hợp 96% không cho biết từng câu trả lời được chấm thế nào. Nếu tài liệu Osaka thực sự hỗ trợ các thông tin về tiện nghi, những câu trả lời sai cơ sở vẫn có thể được chấm là có căn cứ.\n- **The suite needs end-to-end correctness scoring instead of the component metrics.** End-to-end correctness scoring giúp phát hiện câu trả lời sai cơ sở. Giữ component metrics cùng với phép chấm này giúp nhóm xác định bước nào có vấn đề, chẳng hạn retrieval chọn sai tài liệu hay mô hình đưa ra thông tin thiếu căn cứ.\n- **The groundedness judge is miscalibrated and labels unsupported amenity claims as supported.** Groundedness judge có thể chấm đúng theo tiêu chí hiện tại nếu các thông tin về tiện nghi được tài liệu Osaka hỗ trợ. Retrieval logs cho thấy tài liệu sai cơ sở đã được đưa vào context, nên chưa có căn cứ để kết luận bộ chấm bị lệch.\n\n#### Từ khóa\n\n- **Groundedness** kiểm tra các thông tin trong câu trả lời có căn cứ trong tài liệu mô hình nhận được hay không.\n- **Retrieval precision** đo tỷ lệ tài liệu truy xuất có liên quan đến yêu cầu. Với câu hỏi riêng về một cơ sở, tài liệu nói về tiện nghi của cơ sở khác không phải là nguồn phù hợp.\n\n#### Khuyến nghị\n\nThêm ca kiểm thử có câu hỏi giống nhau cho Lisbon và Osaka. Kiểm tra retrieval có đưa vào tài liệu đúng cơ sở và câu trả lời cuối có mô tả đúng tiện nghi của cơ sở đó hay không. Giữ phép đo groundedness để phát hiện thông tin thiếu căn cứ trong retrieved context.\n\n#### Tài liệu tham khảo\n\n- [Claude Certified Developer – Professional Exam Guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf#page=6)\n- [Enhancing RAG with Contextual Retrieval](https://platform.claude.com/cookbook/capabilities-contextual-embeddings-guide)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Claude Certified Developer – Professional Exam Guide",
    "url": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf#page=6"
   },
   {
    "title": "Enhancing RAG with Contextual Retrieval",
    "url": "https://platform.claude.com/cookbook/capabilities-contextual-embeddings-guide"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 84
 },
 {
  "no": 52,
  "id": 10765,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Horizon Crest Hospitality. The company operates a guest concierge agent across its properties in Lisbon, Osaka, and Vancouver, with property-level configuration and a shared platform team. The concierge answers property questions, coordinates requests with booking and housekeeping tools, and must stay within tight latency and cost budgets in every region.\n\nThe shared platform dashboard shows that failed booking-tool calls across the concierge fleet tripled on Monday. The platform team shipped no release that day. You group the failed calls by property and find that 94 percent originate from Osaka, where the property team enabled a new room-upgrade workflow on Monday morning. Failure rates for Lisbon and Vancouver match the prior week.\n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A behavior shift in the model tier that serves all regions"
   },
   {
    "key": "B",
    "text": "A property-level configuration change in the Osaka room-upgrade workflow"
   },
   {
    "key": "C",
    "text": "Transient infrastructure noise in the booking-tool backend"
   },
   {
    "key": "D",
    "text": "A regression in the shared platform code across all properties"
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Property-level configuration change trong Osaka room-upgrade workflow là giả thuyết có khả năng nhất. Số booking-tool calls thất bại trên toàn hệ thống tăng gấp ba vào thứ Hai, 94% số lần thất bại đến từ Osaka và Osaka đã bật workflow đó vào sáng thứ Hai. Tỷ lệ lỗi ở Lisbon và Vancouver vẫn ngang tuần trước, nên cần kiểm tra thay đổi cục bộ ở Osaka trước. \n\n#### Giải thích các phương án sai \n\n- **A behavior shift in the model tier that serves all regions** — Behavior shift ở model tier dùng chung là một giả thuyết. Tuy nhiên, hai property còn lại giữ nguyên tỷ lệ lỗi và thời điểm phát sinh lỗi tại Osaka trùng với lúc bật workflow ở đó.\n- **Transient infrastructure noise in the booking-tool backend** — Transient infrastructure noise có thể gây lỗi lẻ tẻ ở booking-tool backend. Dữ liệu đang có chỉ ra một bất thường tập trung ở Osaka và có một thay đổi tại đó để kiểm tra trước.\n- **A regression in the shared platform code across all properties** — Regression trong shared platform code có thể ảnh hưởng nhiều property. Không có release chung hôm đó và tỷ lệ lỗi ở hai property còn lại không đổi, nên dữ liệu hiện có ưu tiên giả thuyết về cấu hình local. \n\n#### Từ khóa\n\n- **property-level configuration** — Thiết lập có thể thay đổi riêng ở từng property, chẳng hạn tùy chọn bật room-upgrade workflow tại Osaka.\n- **failure rate** — Tỷ lệ số tool calls thất bại trên tổng số tool calls của cùng property và cùng kỳ. Chỉ số này phân biệt tỷ lệ lỗi với phần đóng góp của property vào tổng số lỗi. \n\n#### Khuyến nghị \n\nSo sánh failure rate trước và sau lúc bật workflow ở Osaka, rồi mở trace lỗi để xem booking tool nhận gì và trả về gì. Kiểm tra cùng dấu hiệu ở các property còn lại trước khi quy lỗi cho shared platform. \n\n#### Tài liệu tham khảo \n\n- [Building strong safety evaluations](https://www.anthropic.com/research/building-strong-safety-evaluations#report)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents)\n- [Inspect sessions and track usage](https://platform.claude.com/docs/en/managed-agents/session-observability#inspect-a-session-in-the-console)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Building strong safety evaluations",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations#report"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents"
   },
   {
    "title": "Inspect sessions and track usage",
    "url": "https://platform.claude.com/docs/en/managed-agents/session-observability#inspect-a-session-in-the-console"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 19
 },
 {
  "no": 53,
  "id": 13323,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality. \n\nA client engagement asks the copilot to screen 420 supplier annual reports for the same six disclosure items before the sector brief is drafted. Every report goes through identical screening steps, and no report's findings change how any other report is handled. In the current design, the lead agent delegates one report at a time to a subagent and reads that subagent's findings before it delegates the next report. A pilot on 40 reports ran for nine hours. \n\nWhich orchestration approach should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Keep subagent delegation and let the lead agent dispatch ten reports at a time in parallel."
   },
   {
    "key": "B",
    "text": "Have one agent screen every report itself and consult an advisor model while planning."
   },
   {
    "key": "C",
    "text": "Run a dynamic workflow that fans the reports out in parallel phases and merges results."
   },
   {
    "key": "D",
    "text": "Form an agent team whose peers split the reports through messages and a shared task list."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Run a dynamic workflow that fans the reports out in parallel phases and merges results.**\n- Giao mỗi báo cáo cho một tác vụ sàng lọc độc lập theo cùng sáu tiêu chí công bố thông tin. Workflow chạy nhiều tác vụ đồng thời, rồi hợp nhất kết quả trước khi soạn báo cáo ngành.\n\n#### Giải thích các phương án sai\n\n- **Keep subagent delegation and let the lead agent dispatch ten reports at a time in parallel.** — Chạy mười báo cáo đồng thời nhanh hơn cách tuần tự hiện tại, nhưng agent chính vẫn phải điều phối từng nhóm. Workflow có thể đảm nhiệm việc phân phối và thu kết quả theo cùng một quy trình.\n- **Have one agent screen every report itself and consult an advisor model while planning.** — Mô hình cố vấn có thể hỗ trợ lập kế hoạch, nhưng một agent vẫn phải xử lý toàn bộ 420 báo cáo. Khối lượng sàng lọc độc lập vẫn chưa được phân bổ để chạy song song.\n- **Form an agent team whose peers split the reports through messages and a shared task list.** — Các agent có thể tự chia việc, nhưng việc trao đổi và duy trì danh sách tác vụ làm tăng công sức phối hợp. Kết quả của mỗi báo cáo không cần được trao đổi để xử lý các báo cáo khác.\n\n#### Khái niệm chính\n\n**Fan-out/fan-in** phân phối các đầu vào độc lập để xử lý đồng thời, rồi thu kết quả tại bước tổng hợp. Trong bài này, mỗi báo cáo là một đơn vị xử lý độc lập. Bước soạn báo cáo ngành mới cần kết quả từ nhiều nguồn.\n\n#### Khuyến nghị\n\nDùng cùng một cấu trúc đầu ra cho cả sáu tiêu chí, kèm mã báo cáo và vị trí bằng chứng. Đặt mức chạy đồng thời phù hợp với hạn mức API và kiểm tra kết quả đã bao phủ đủ 420 báo cáo trước khi soạn bản tổng hợp.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**dynamic workflow, Keep subagent delegation, every report, reports through messages[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Building effective agents",
    "url": "https://www.anthropic.com/research/building-effective-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 136
 },
 {
  "no": 54,
  "id": 10791,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality.\n\nA Meridian Advisory Group brief runs as one conversation for five days, and input spend climbs each day as the history grows. Leadership sets two constraints: cut token spend in half, and keep cache reads high between interventions.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Strip thinking blocks from earlier turns before each request."
   },
   {
    "key": "B",
    "text": "Enable server-side compaction and keep the cached system prompt prefix in place."
   },
   {
    "key": "C",
    "text": "Trim the oldest messages client-side to a fixed ceiling on every request."
   },
   {
    "key": "D",
    "text": "Move the job to a smaller model tier at the midpoint of each day."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Bật server-side compaction và đặt cache breakpoint riêng ở cuối system prompt ổn định. Khi lịch sử chạm ngưỡng token, API tạo bản tóm tắt để các lệnh gọi sau có thể dùng ít input tokens hơn. Khi bản tóm tắt đổi, system prompt prefix vẫn có thể được đọc từ cache nếu còn hạn và khớp nội dung. \n\n#### Giải thích các phương án sai \n\n- **Trim the oldest messages client-side to a fixed ceiling on every request.** — Client-side trimming giữ lịch sử trong giới hạn cố định. Bỏ thông điệp cũ ở đầu lịch sử có thể phá prefix match ở breakpoint trong phần hội thoại và làm mất chi tiết cũ mà không tóm tắt.\n- **Strip thinking blocks from earlier turns before each request.** — Bỏ thinking blocks có thể giảm input tokens trên model còn giữ các blocks đó. Messages và tool results vẫn tăng dần, và xóa một thinking block đã được cache có thể làm phần prefix sau vị trí đó không còn khớp.\n- **Move the job to a smaller model tier at the midpoint of each day.** — Đổi sang smaller model tier giữa ngày có thể giảm giá mỗi token. Cách đó không tự rút ngắn lịch sử hội thoại gửi ở các lệnh gọi tiếp theo. \n\n#### Từ khóa\n\n- **server-side compaction** — API thay phần lịch sử cũ bằng bản tóm tắt gọn hơn khi chạm ngưỡng token.\n- **cache breakpoint** — Điểm kết thúc đoạn cần cache riêng. Đặt trước phần hội thoại thay đổi giúp giữ khả năng đọc lại system prompt khi bản tóm tắt được cập nhật. \n\n#### Khuyến nghị \n\nTrên model và nền tảng hỗ trợ threshold compaction beta, giữ cache breakpoint trước lịch sử thay đổi. Với các job đại diện, đo cache reads giữa các lần compaction và tính cả token lập bản tóm tắt từ usage.iterations để kiểm tra mục tiêu giảm chi phí token 50%. \n\n#### Tài liệu tham khảo \n\n- [Compaction at a token threshold](https://platform.claude.com/docs/en/build-with-claude/compaction-threshold)\n- [Compaction at a token threshold](https://platform.claude.com/docs/en/build-with-claude/compaction-threshold#prompt-caching)\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#cache-storage-and-sharing)\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#caching-with-thinking-blocks)\n- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing#model-pricing)\n- [Compaction at a token threshold](https://platform.claude.com/docs/en/build-with-claude/compaction-threshold)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Compaction at a token threshold",
    "url": "https://platform.claude.com/docs/en/build-with-claude/compaction-threshold"
   },
   {
    "title": "Compaction at a token threshold",
    "url": "https://platform.claude.com/docs/en/build-with-claude/compaction-threshold#prompt-caching"
   },
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching#cache-storage-and-sharing"
   },
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching#caching-with-thinking-blocks"
   },
   {
    "title": "Pricing",
    "url": "https://platform.claude.com/docs/en/about-claude/pricing#model-pricing"
   },
   {
    "title": "Compaction at a token threshold",
    "url": "https://platform.claude.com/docs/en/build-with-claude/compaction-threshold"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 44
 },
 {
  "no": 55,
  "id": 10785,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality.\n\nA two-engineer platform team maintains the copilot's execution infrastructure. On-call records for the quarter attribute 30 of 41 incidents to home-built checkpointing, state storage, and disconnection recovery rather than to prompt or model behavior. Multi-hour jobs must survive client disconnections and resume with progress intact. The team evaluates a managed agent harness that provides hosted execution, state management, and execution tracing.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Move state storage to a managed database and keep the remaining home-built components."
   },
   {
    "key": "B",
    "text": "Hire an additional platform engineer and harden the home-built execution stack."
   },
   {
    "key": "C",
    "text": "Adopt the managed harness and refocus the team on prompts, evaluation, and job quality."
   },
   {
    "key": "D",
    "text": "Rebuild the checkpointing layer on the orchestration framework the team already operates."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Adopt the managed harness and refocus the team on prompts, evaluation, and job quality. Checkpointing, state storage và disconnection recovery do nhóm tự xây chiếm 30 trong 41 sự cố. Managed harness chạy job và lưu session state ở máy chủ, nên client có thể kết nối lại cùng session để xem tiến độ đã lưu. Execution tracing cho nhóm thấy các bước job đã thực hiện để điều tra vấn đề về chất lượng. \n\n#### Giải thích các phương án sai \n\n- **Hire an additional platform engineer and harden the home-built execution stack.** — Tuyển thêm một platform engineer giúp tăng năng lực bảo trì. Đội vẫn phải vận hành và sửa lỗi trên toàn bộ home-built execution stack.\n- **Rebuild the checkpointing layer on the orchestration framework the team already operates.** — Viết lại checkpointing layer trên orchestration framework hiện có tập trung vào một lớp. Đội vẫn phải duy trì state storage và disconnection recovery.\n- **Move state storage to a managed database and keep the remaining home-built components.** — Managed database giảm phần việc vận hành state storage. Đội vẫn phải duy trì checkpointing và disconnection recovery do mình xây dựng. \n\n#### Từ khóa\n\n- **managed harness** — Nền tảng đứng ra chạy agent và lưu trạng thái để công việc có thể tiếp tục từ tiến độ đã lưu.\n- **execution tracing** — Bản ghi cho phép đội xem thứ tự các bước, như lượt gọi mô hình và lượt sử dụng công cụ. \n\n#### Khuyến nghị \n\nTrong lúc thử managed harness, ngắt client giữa một job kéo dài nhiều giờ rồi kết nối lại đúng session. Dùng event history và execution tracing để xác nhận progress vẫn còn và kiểm tra những việc agent làm trong lúc client mất kết nối. \n\n#### Tài liệu tham khảo \n\n- [Claude Managed Agents overview — Claude Platform Docs](https://platform.claude.com/docs/en/managed-agents/overview)\n- [Inspect sessions and track usage](https://platform.claude.com/docs/en/managed-agents/session-observability#inspect-a-session-in-the-console)\n- [Session event stream](https://platform.claude.com/docs/en/managed-agents/events-and-streaming#reconnect-without-missing-events)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Claude Managed Agents overview — Claude Platform Docs",
    "url": "https://platform.claude.com/docs/en/managed-agents/overview"
   },
   {
    "title": "Inspect sessions and track usage",
    "url": "https://platform.claude.com/docs/en/managed-agents/session-observability#inspect-a-session-in-the-console"
   },
   {
    "title": "Session event stream",
    "url": "https://platform.claude.com/docs/en/managed-agents/events-and-streaming#reconnect-without-missing-events"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 38
 },
 {
  "no": 56,
  "id": 10790,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality.\n\nConsultants ask for a confidence indicator on each brief section so they know what to verify before delivery. An engineer proposes displaying the mean cosine similarity of the section's retrieved passages.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Ask the model to append a self-rated confidence percentage to each section."
   },
   {
    "key": "B",
    "text": "Publish the mean similarity score of the retrieved passages for each section."
   },
   {
    "key": "C",
    "text": "Show the count of sources the agent read for each section."
   },
   {
    "key": "D",
    "text": "Report the share of claims in each section that cite a supporting passage."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Báo tỷ lệ claims trong từng phần có citation dẫn đến supporting passage. Lấy số claims thực sự được đoạn trích hỗ trợ chia cho tổng số claims trong phần. Consultants có thể ưu tiên kiểm tra các claims còn thiếu bằng chứng và vẫn cần đánh giá độ tin cậy của nguồn. \n\n#### Giải thích các phương án sai \n\n- **Show the count of sources the agent read for each section.** — Source count cho biết agent đọc bao nhiêu nguồn. Một phần có thể đọc nhiều nguồn nhưng vẫn có claims mà không nguồn nào hỗ trợ.\n- **Publish the mean similarity score of the retrieved passages for each section.** — Mean cosine similarity tóm tắt mức độ gần giữa truy vấn và các đoạn đã truy xuất theo cách đo đó. Đoạn văn liên quan chủ đề vẫn có thể không chứa bằng chứng cho claim cụ thể trong brief.\n- **Ask the model to append a self-rated confidence percentage to each section.** — Self-rated confidence percentage thể hiện đánh giá của model về nội dung của chính nó. Nếu chưa hiệu chỉnh bằng kết quả kiểm chứng, con số đó chưa cho biết xác suất đúng đáng tin cậy và cũng không chỉ ra đoạn văn để consultants kiểm tra. \n\n#### Từ khóa\n\n- **groundedness checks** — Đối chiếu từng claim với nguồn để xem nguồn có thực sự hỗ trợ nội dung của claim hay không.\n- **citation** — Liên kết từ claim tới đoạn trích hoặc vị trí trong tài liệu để người đọc có thể đối chiếu. \n\n#### Khuyến nghị \n\nTính tỷ lệ sau khi kiểm tra từng claim với đoạn được trích. Đánh dấu các claims thiếu citation hoặc có citation không đủ căn cứ và đưa đoạn trích vào phần rà soát khi có. \n\n#### Tài liệu tham khảo \n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#evaluating-research-agents)\n- [Citations](https://platform.claude.com/docs/en/build-with-claude/citations)\n- [Contextual retrieval in AI systems](https://www.anthropic.com/research/contextual-retrieval#a-primer-on-rag-scaling-to-larger-knowledge-bases)\n- [Language models (mostly) know what they know](https://www.anthropic.com/research/language-models-mostly-know-what-they-know)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents#evaluating-research-agents"
   },
   {
    "title": "Citations",
    "url": "https://platform.claude.com/docs/en/build-with-claude/citations"
   },
   {
    "title": "Contextual retrieval in AI systems",
    "url": "https://www.anthropic.com/research/contextual-retrieval#a-primer-on-rag-scaling-to-larger-knowledge-bases"
   },
   {
    "title": "Language models (mostly) know what they know",
    "url": "https://www.anthropic.com/research/language-models-mostly-know-what-they-know"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 43
 },
 {
  "no": 57,
  "id": 10787,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality.\n\nCopilot jobs at Meridian Advisory Group call the model in sequence, and each call depends on the previous tool result. Agents read retrieved sources between calls for stretches that outlast the default cache lifetime. Job telemetry shows the 40,000-token instruction and tool prefix is written to cache 11 times in a typical job and read twice. Cache creation tokens account for 62 percent of job spend.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Submit the copilot jobs through the Batch API on a nightly schedule."
   },
   {
    "key": "B",
    "text": "Request the extended cache lifetime for the instruction and tool prefix."
   },
   {
    "key": "C",
    "text": "Add a cache breakpoint after each tool result inside the job context."
   },
   {
    "key": "D",
    "text": "Run the copilot jobs on a Haiku-tier model from start to finish."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Dùng 1-hour cache cho instruction and tool prefix gồm 40.000 token. Nếu lệnh gọi kế tiếp bắt đầu sau hơn 5 phút nhưng cache entry vẫn còn trong thời hạn 1 giờ và prefix trùng khớp, lệnh gọi có thể đọc lại prefix từ cache. Cách này nhắm vào các lần ghi lặp trong đề, nơi cache creation tokens chiếm 62% chi phí của job. \n\n#### Giải thích các phương án sai \n\n- **Add a cache breakpoint after each tool result inside the job context.** — Cache breakpoint sau mỗi tool result có thể giúp dùng lại phần lịch sử còn trùng khớp. Nếu chỉ thêm breakpoint, thời hạn 5 phút của instruction and tool prefix không đổi, nên khoảng nghỉ dài vẫn có thể gây cache miss.\n- **Submit the copilot jobs through the Batch API on a nightly schedule.** — Batch API xử lý các yêu cầu đã gửi theo cách độc lập và bất đồng bộ. Lịch chạy hằng đêm không cung cấp tool result từ lệnh gọi trước cho lệnh gọi sau đang phụ thuộc vào kết quả đó.\n- **Run the copilot jobs on a Haiku-tier model from start to finish.** — Dùng Haiku-tier model cho toàn bộ job có thể giảm giá mỗi token. Đổi model không tự kéo dài cache lifetime của prefix và cần kiểm tra lại chất lượng đầu ra. \n\n#### Từ khóa\n\n- **cache lifetime** — Thời gian cache entry có thể dùng lại, tính từ khi bắt đầu lệnh gọi ghi hoặc đọc entry.\n- **cache breakpoint** — Điểm kết thúc phần prefix cần lưu. Đặt ở cuối phần hướng dẫn và công cụ ổn định giúp ứng dụng dùng lại phần đó khi nội dung phía sau thay đổi. \n\n#### Khuyến nghị \n\nĐo khoảng cách từ lúc bắt đầu lệnh gọi ghi hoặc đọc cache đến lúc bắt đầu lệnh gọi kế tiếp. Nếu khoảng cách thường vượt 5 phút nhưng vẫn trong 1 giờ, thử 1-hour cache và so sánh số token đọc, ghi cùng tổng chi phí vì mỗi lần ghi có giá cao hơn. \n\n#### Tài liệu tham khảo \n\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#1-hour-cache-duration)\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#cache-storage-and-sharing)\n- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing#how-the-message-batches-api-works)\n- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing#model-pricing)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching#1-hour-cache-duration"
   },
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching#cache-storage-and-sharing"
   },
   {
    "title": "Batch processing",
    "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#how-the-message-batches-api-works"
   },
   {
    "title": "Pricing",
    "url": "https://platform.claude.com/docs/en/about-claude/pricing#model-pricing"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 40
 },
 {
  "no": 58,
  "id": 13321,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality. \n\nDuring a multi-hour job, the copilot summarized a page that carried an embedded demand for a fabricated citation. The page left the context window long before the job finished. Three hours later the copilot inserted the fabricated citation into the draft brief. \n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Injected instructions copied into the working notes and re-read on later turns."
   },
   {
    "key": "B",
    "text": "Sampling variance across the long run that degraded citation quality."
   },
   {
    "key": "C",
    "text": "A context overflow that dropped the citation rules from the system prompt."
   },
   {
    "key": "D",
    "text": "A cache that served the hostile page again in a later search call."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Injected instructions copied into the working notes and re-read on later turns.**\n- Copilot có thể đã chép chỉ dẫn từ trang vào ghi chú khi tóm tắt. Khi ghi chú được đọc lại ở lượt soạn báo cáo, chỉ dẫn quay lại ngữ cảnh và có thể dẫn đến đúng trích dẫn giả mà trang đã yêu cầu.\n\n#### Giải thích các phương án sai\n\n- **Sampling variance across the long run that degraded citation quality.** — Biến động khi sinh câu trả lời có thể gây lỗi trích dẫn nói chung. Việc bản nháp chứa đúng trích dẫn giả mà trang đã yêu cầu phù hợp hơn với khả năng chỉ dẫn đó được lưu trong ghi chú.\n- **A context overflow that dropped the citation rules from the system prompt.** — Việc trang gốc rời cửa sổ ngữ cảnh không chứng minh quy tắc trích dẫn trong system prompt bị mất. Giả thuyết này cũng không giải thích vì sao copilot chèn đúng trích dẫn giả đó.\n- **A cache that served the hostile page again in a later search call.** — Giả thuyết này cần bằng chứng rằng một lượt tìm kiếm sau đó đã trả lại trang. Đề bài cho biết copilot tích lũy ghi chú, nên ghi chú là nơi cần kiểm tra trước.\n\n#### Khái niệm chính\n\n**Memory & Context Poisoning** xảy ra khi nội dung không đáng tin bị lưu vào trạng thái mà agent sẽ tái sử dụng, chẳng hạn ghi chú hoặc bản tóm tắt. Khi được đọc lại, nội dung đó có thể ảnh hưởng đến kết quả ngay cả khi tài liệu gốc đã rời ngữ cảnh.\n\n#### Khuyến nghị\n\nĐối chiếu lịch sử ghi và đọc ghi chú với ngữ cảnh của lượt soạn báo cáo để xác minh nguyên nhân. Lưu dữ kiện kèm nguồn ở dạng có cấu trúc và kiểm tra mỗi trích dẫn trong bản nháp có tồn tại và hỗ trợ nhận định tương ứng.\n\n#### Tài liệu tham khảo\n\n- [OWASP — ASI06: Memory & Context Poisoning](https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning/)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**Injected instructions copied, citation quality, context overflow, hostile page again[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "OWASP — ASI06: Memory & Context Poisoning",
    "url": "https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning/"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 134
 },
 {
  "no": 59,
  "id": 13322,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality. \n\nDuring multi-hour jobs the agent copies every page it reads into context. Late sections of the resulting briefs contradict earlier findings, and drafting quality drops once a job passes the halfway point of the context window. \n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Split each job across two agents that each read half of the sources."
   },
   {
    "key": "B",
    "text": "Move the jobs to a model tier with a longer context window."
   },
   {
    "key": "C",
    "text": "Store lightweight source references and notes, and load full passages only at drafting time."
   },
   {
    "key": "D",
    "text": "Shorten each stored page to its opening paragraph before adding it to context."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Store lightweight source references and notes, and load full passages only at drafting time.**\n- Lưu các phát hiện chính cùng tham chiếu đến nguồn. Khi soạn từng phần, nạp nguyên văn những đoạn liên quan để đối chiếu với phát hiện trước đó và kiểm tra xem nguồn có hỗ trợ nhận định được trích dẫn hay không.\n\n#### Giải thích các phương án sai\n\n- **Move the jobs to a model tier with a longer context window.** — Cửa sổ ngữ cảnh dài hơn chứa được nhiều nội dung hơn, nhưng agent vẫn tiếp tục tích lũy toàn bộ các trang đã đọc. Trong tình huống này, chất lượng đã giảm trước khi chạm giới hạn.\n- **Split each job across two agents that each read half of the sources.** — Chia nguồn giúp giảm lượng nội dung mỗi agent phải đọc. Tuy nhiên, phương án này chưa giải quyết việc đối chiếu phát hiện giữa hai nhóm nguồn hoặc chọn bằng chứng cho bản tổng hợp cuối.\n- **Shorten each stored page to its opening paragraph before adding it to context.** — Đoạn mở đầu có thể thiếu số liệu, điều kiện áp dụng hoặc kết luận cần để kiểm chứng nhận định. Vị trí của đoạn văn trong tài liệu không quyết định mức độ liên quan của nó.\n\n#### Khái niệm chính\n\n**Just-in-time retrieval** dùng tham chiếu gọn để nạp nội dung đúng lúc cần. **Structured note-taking** lưu phát hiện cùng vị trí bằng chứng, giúp agent duy trì mạch phân tích qua nhiều lượt và truy lại đoạn gốc khi viết.\n\n#### Khuyến nghị\n\nLưu mỗi phát hiện kèm mã tài liệu và vị trí đoạn nguồn. Khi soạn một phần báo cáo, nạp các đoạn hỗ trợ phần đó, đối chiếu với những phát hiện liên quan trước đó và xác minh từng trích dẫn dựa trên nội dung gốc.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**lightweight source references, context window, across two agents, opening paragraph before[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Effective context engineering for AI agents",
    "url": "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 135
 },
 {
  "no": 60,
  "id": 10789,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality.\n\nQuarterly telemetry splits the copilot's jobs into two classes. Daily market summaries follow the same retrieval and drafting path on 98 percent of runs, carry 80 percent of job volume, and account for 70 percent of model spend. A fixed-workflow prototype runs a summary at a third of the agent's cost. Custom in-depth briefs branch unpredictably across sources, and consultants rate agent-written briefs above the earlier scripted drafts. Finance requires a 40 percent cut in model spend with no quality drop that consultants notice.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Keep both job classes on the agent and route summary jobs to a smaller model tier."
   },
   {
    "key": "B",
    "text": "Run both classes through the agent with a hard cap on turns for summary jobs."
   },
   {
    "key": "C",
    "text": "Move both job classes to a deterministic workflow and accept the change in brief quality."
   },
   {
    "key": "D",
    "text": "Migrate the market summaries to a fixed workflow and keep the agent for in-depth briefs."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Chuyển daily market summaries sang fixed workflow và giữ agent cho custom in-depth briefs. Nếu cơ cấu job giữ nguyên và toàn bộ summaries đạt mức chi phí bằng một phần ba hiện tại, phần tiết kiệm dự kiến là 70% × hai phần ba, tức khoảng 46.7% tổng model spend, vượt mục tiêu 40%. Agent vẫn chọn được hướng nghiên cứu phù hợp cho briefs vốn được consultants đánh giá cao hơn bản soạn theo kịch bản. \n\n#### Giải thích các phương án sai \n\n- **Keep both job classes on the agent and route summary jobs to a smaller model tier.** — Smaller model tier có thể giảm giá token của summaries và vẫn cho agent chọn các bước. Đề bài đưa số đo tiết kiệm cho fixed workflow, còn cách đổi model chưa có kết quả chi phí và chất lượng tương ứng.\n- **Run both classes through the agent with a hard cap on turns for summary jobs.** — Hard cap on turns giới hạn số lượt xử lý của mỗi summary. Khi chạm giới hạn, agent có thể dừng trước khi tìm đủ nguồn hoặc viết xong, và đề bài chưa cho thấy cách này đạt cả mục tiêu chi phí lẫn chất lượng.\n- **Move both job classes to a deterministic workflow and accept the change in brief quality.** — Deterministic workflow áp dụng cho cả hai nhóm sẽ chuẩn hóa các bước. Phương án chấp nhận thay đổi chất lượng ở custom in-depth briefs, dù consultants đánh giá bản do agent viết cao hơn bản soạn theo kịch bản trước đó. \n\n#### Từ khóa\n\n- **fixed workflow** — Các bước được định trước, phù hợp khi việc tìm nguồn và soạn nội dung thường đi theo cùng một quy trình.\n- **agent** — Hệ thống dùng model để chọn bước kế tiếp, nên có thể đổi nguồn hoặc hướng tìm kiếm khi brief rẽ nhánh. \n\n#### Khuyến nghị \n\nThử fixed workflow trên cả summaries đi theo quy trình thường gặp và những trường hợp rẽ nhánh. Nếu trường hợp ngoại lệ vẫn cần agent, tính cả chi phí fallback khi xác nhận mức giảm 40% và kiểm tra xem consultants có nhận thấy chất lượng giảm hay không. \n\n#### Tài liệu tham khảo \n\n- [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents#when-and-when-not-to-use-agents)\n- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing#model-pricing)\n- [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents#agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Building effective AI agents",
    "url": "https://www.anthropic.com/research/building-effective-agents#when-and-when-not-to-use-agents"
   },
   {
    "title": "Pricing",
    "url": "https://platform.claude.com/docs/en/about-claude/pricing#model-pricing"
   },
   {
    "title": "Building effective AI agents",
    "url": "https://www.anthropic.com/research/building-effective-agents#agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 42
 },
 {
  "no": 61,
  "id": 13319,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality. \n\nThe copilot at Meridian Advisory Group sends a stable system prompt, a fixed tool list, and the growing conversation on each request. A developer adds the current date and time to the first line of the system prompt. Cache reads drop to zero on every request afterward. \n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Enable server-side compaction on the conversation history."
   },
   {
    "key": "B",
    "text": "Move the timestamp into the newest user message after the cached prefix."
   },
   {
    "key": "C",
    "text": "Refresh the timestamp only at the start of each hour."
   },
   {
    "key": "D",
    "text": "Add a cache breakpoint directly after the line that carries the timestamp."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Move the timestamp into the newest user message after the cached prefix.**\n- Đưa timestamp vào tin nhắn người dùng mới nhất, sau phần đầu prompt được cache. Danh sách công cụ, system prompt và phần lịch sử ổn định nằm trước điểm đánh dấu có thể khớp với cache đã tạo, trong khi mô hình vẫn nhận thời gian hiện tại ở mỗi request.\n\n#### Giải thích các phương án sai\n\n- **Enable server-side compaction on the conversation history.** — Compaction giúp quản lý lịch sử dài, nhưng timestamp vẫn thay đổi trong system prompt và làm phần đầu prompt không khớp.\n- **Refresh the timestamp only at the start of each hour.** — Cache có thể được tái sử dụng trong cùng một giờ, nhưng phần đầu prompt lại thay đổi khi sang giờ mới. Timestamp cũng mất độ chính xác theo từng request.\n- **Add a cache breakpoint directly after the line that carries the timestamp.** — Cache breakpoint áp dụng đến hết khối được đánh dấu. Đặt nó ngay sau timestamp vẫn đưa giá trị thay đổi vào phần được cache.\n\n#### Khái niệm chính\n\n**Prompt caching** tái sử dụng phần đầu prompt khi nội dung đến điểm đánh dấu khớp với một mục đã lưu. Claude xét nội dung theo thứ tự `tools`, `system`, rồi `messages`. Nội dung thay đổi theo request nên nằm sau điểm đánh dấu của phần ổn định.\n\n#### Khuyến nghị\n\nĐặt `cache_control` trên khối ổn định cuối cùng cần tái sử dụng và thêm timestamp sau khối đó. Gửi hai request liên tiếp với timestamp khác nhau rồi kiểm tra `cache_read_input_tokens` ở request thứ hai để xác nhận cache hit.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**timestamp, newest user message, system prompt, Enable server-side compaction[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 132
 },
 {
  "no": 62,
  "id": 10786,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality.\n\nThe copilot ingests public sources into an embedding index overnight, and consultants report that briefs miss filings and articles published the same day. Repairs to the ingestion jobs and re-embedding of changed sources also cost the team one engineer-day each week.\n\nWhich retrieval approach should you use for the copilot's source gathering?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Agentic search that queries live sources at run time"
   },
   {
    "key": "B",
    "text": "A reranking stage over the nightly index candidates"
   },
   {
    "key": "C",
    "text": "A larger embedding model over the nightly index"
   },
   {
    "key": "D",
    "text": "Hourly re-embedding of changed and new sources"
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Agentic search that queries live sources at run time. Khi viết brief, agent tìm filings và articles trực tiếp từ các nguồn công khai. Nếu search tool truy cập được các tài liệu xuất bản trong ngày, agent có thể đưa chúng vào brief ngay, giảm phụ thuộc vào ingestion jobs và re-embedding qua đêm để cập nhật nguồn. \n\n#### Giải thích các phương án sai \n\n- **Hourly re-embedding of changed and new sources** — Hourly re-embedding có thể rút ngắn thời gian chờ cập nhật. Đội vẫn phải duy trì ingestion jobs và re-embedding, và tài liệu mới phải chờ đến lần cập nhật tiếp theo.\n- **A larger embedding model over the nightly index** — Embedding model lớn hơn có thể giúp tìm nội dung liên quan trong nightly index. Các nguồn xuất bản sau lần cập nhật vẫn chưa có trong nightly index.\n- **A reranking stage over the nightly index candidates** — Reranking stage sắp xếp lại nightly index candidates đã tìm thấy. Các tài liệu mới trong ngày chưa có trong nightly index vẫn nằm ngoài tập kết quả này. \n\n#### Từ khóa\n\n- **agentic search** — Agent chọn truy vấn và tìm thông tin khi đang thực hiện công việc, dựa trên nhu cầu của brief.\n- **nightly index** — Tập dữ liệu tìm kiếm được cập nhật ban đêm. Nội dung mới phải đợi lần cập nhật tiếp theo để có mặt trong đó. \n\n#### Khuyến nghị \n\nKhi brief cần nguồn trong ngày, truy vấn live sources lúc job chạy, rồi mở nguồn gốc để kiểm tra ngày xuất bản trước khi trích dẫn. \n\n#### Tài liệu tham khảo \n\n- [Web search tool — Claude Platform Docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)\n- [Introducing Contextual Retrieval](https://www.anthropic.com/research/contextual-retrieval)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Web search tool — Claude Platform Docs",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool"
   },
   {
    "title": "Introducing Contextual Retrieval",
    "url": "https://www.anthropic.com/research/contextual-retrieval"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 39
 },
 {
  "no": 63,
  "id": 13320,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality. \n\nThe team adds an injection classifier that scans each fetched page before the copilot reads it. The classifier misses two percent of attacks in the current suite. Leadership asks whether the classifier alone closes the exfiltration risk. \n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A missed injection still reaches an agent that holds private notes and composes outbound requests."
   },
   {
    "key": "B",
    "text": "The remaining exposure sits in the classifier vendor's supply chain rather than in missed detections."
   },
   {
    "key": "C",
    "text": "The classifier closes the risk once its miss rate falls below one percent."
   },
   {
    "key": "D",
    "text": "Scanning every fetched page also protects the working notes built from those pages."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **A missed injection still reaches an agent that holds private notes and composes outbound requests.**\n- Bộ phân loại giúp phát hiện chỉ dẫn độc hại trên các trang được tải về. Nếu bỏ sót một chỉ dẫn, agent vẫn có thể đọc chỉ dẫn đó trong khi có quyền truy cập ghi chú nội bộ và tạo yêu cầu gửi ra ngoài. Rủi ro rò rỉ dữ liệu vì thế vẫn tồn tại.\n\n#### Giải thích các phương án sai\n\n- **The classifier closes the risk once its miss rate falls below one percent.** — Tỷ lệ bỏ sót dưới 1% vẫn để lọt một số trường hợp trong bộ kiểm thử. Kết quả đó cũng không bảo đảm bộ lọc sẽ phát hiện các dạng tấn công mới.\n- **The remaining exposure sits in the classifier vendor's supply chain rather than in missed detections.** — Đề bài đã xác định một rủi ro cụ thể từ các trường hợp bộ lọc bỏ sót. Không cần giả định sự cố chuỗi cung ứng để giải thích rủi ro này.\n- **Scanning every fetched page also protects the working notes built from those pages.** — Quét trang chỉ kiểm tra nội dung đầu vào. Nội dung lọt qua vẫn có thể ảnh hưởng đến ghi chú, và bước quét này không kiểm soát dữ liệu được gửi ra ngoài sau đó.\n\n#### Khái niệm chính\n\n**Indirect prompt injection** xảy ra khi chỉ dẫn độc hại nằm trong nội dung bên thứ ba mà agent đọc. **Defense in depth** kết hợp sàng lọc đầu vào, giới hạn quyền đọc dữ liệu và kiểm tra yêu cầu gửi ra ngoài để giảm tác động nếu một lớp kiểm soát bỏ sót.\n\n#### Khuyến nghị\n\nGiữ bộ phân loại và giới hạn công cụ truy xuất nguồn công khai ở những dữ liệu cần thiết cho việc tìm kiếm. Tại lớp thực thi công cụ, kiểm tra đích đến và trường dữ liệu được phép gửi. Xác minh bằng ghi chú giả lập rằng nội dung nội bộ không xuất hiện trong yêu cầu gửi ra ngoài.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Mitigate jailbreaks and prompt injections](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**composes outbound requests, classifier closes, remaining exposure sits, working notes[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Mitigate jailbreaks and prompt injections",
    "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 133
 },
 {
  "no": 64,
  "id": 10788,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Meridian Advisory Group. The firm operates a research copilot that runs multi-hour analysis jobs over public market and industry sources. Agents search, read, and synthesize documents, accumulate working notes, and produce cited briefs for consultants. Jobs run long enough to hit context limits, and the team is accountable for cost, accuracy, and citation quality.\n\nThe team moves the copilot to a managed agent platform whose beta memory feature carries curated records across sessions. An engineer proposes loading each job's full working notes into shared memory before every session starts. Notes from one engagement must never steer analysis for a different engagement, and interrupted jobs must still resume cleanly.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Store all notes in shared memory and tag each record with the engagement name for filtering."
   },
   {
    "key": "B",
    "text": "Reserve shared memory for durable cross-job practices and keep each job's notes in its persisted workspace."
   },
   {
    "key": "C",
    "text": "Disable the memory feature and rely on the session transcript to carry state across jobs."
   },
   {
    "key": "D",
    "text": "Load the full notes of every active job into shared memory and clear them when each job closes."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Chỉ dùng shared memory cho cách làm chung lâu dài, chẳng hạn quy tắc kiểm tra trích dẫn. Ghi working notes vào persisted workspace có quyền truy cập theo từng job. Khi chạy tiếp sau gián đoạn, session nạp lại ghi chú của đúng job, còn các engagement khác không được cấp quyền vào persisted workspace đó. \n\n#### Giải thích các phương án sai \n\n- **Disable the memory feature and rely on the session transcript to carry state across jobs.** — Tắt memory feature loại bỏ việc chia sẻ qua tính năng này. Nếu phải mở session mới để tiếp tục job, session transcript cũ không tự nạp vào context mới.\n- **Store all notes in shared memory and tag each record with the engagement name for filtering.** — Tag theo engagement name giúp lọc kết quả đọc. Session có quyền đọc cả shared memory store vẫn có thể mở các bản ghi mang tag khác, vì tag không giới hạn quyền ở cấp store.\n- **Load the full notes of every active job into shared memory and clear them when each job closes.** — Xóa ghi chú khi job kết thúc có thể giảm lượng dữ liệu còn lưu. Trong thời gian nhiều job cùng chạy, các session dùng chung store vẫn có thể đọc working notes của nhau. \n\n#### Từ khóa\n\n- **shared memory** — Nơi nhiều session có thể đọc kiến thức lâu dài nếu cùng được cấp quyền vào store đó.\n- **persisted workspace** — Nơi lưu trạng thái của một job để có thể nạp lại sau gián đoạn. Quyền truy cập theo job giúp giữ working notes trong đúng phạm vi. \n\n#### Khuyến nghị \n\nVới beta memory feature, cấp quyền chỉ đọc cho tài liệu dùng chung nếu session không cần sửa. Kiểm thử mở session mới để tiếp tục một job, rồi xác minh session của engagement khác không thể mở working notes của job đó. \n\n#### Tài liệu tham khảo \n\n- [Using agent memory](https://platform.claude.com/docs/en/managed-agents/memory#attach-a-memory-store-to-a-session)\n- [Using agent memory](https://platform.claude.com/docs/en/managed-agents/memory)\n- [Cloud environment setup](https://platform.claude.com/docs/en/managed-agents/environments#environment-lifecycle)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Using agent memory",
    "url": "https://platform.claude.com/docs/en/managed-agents/memory#attach-a-memory-store-to-a-session"
   },
   {
    "title": "Using agent memory",
    "url": "https://platform.claude.com/docs/en/managed-agents/memory"
   },
   {
    "title": "Cloud environment setup",
    "url": "https://platform.claude.com/docs/en/managed-agents/environments#environment-lifecycle"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 41
 },
 {
  "no": 65,
  "id": 10759,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Pinnacle Learning Institute. The institute runs a course tutor grounded in its published curriculum and technical library. The tutor must cite its sources and decline to answer questions outside the specified curriculum and technical library. Evaluation suites and calibrated LLM judges enforce a quality bar before any prompt or model change ships. Retrieval quality and judge reliability are your team's responsibility. \n\nA calibration run compares the citation judge with expert labels on 500 sampled tutor answers. Raw agreement is 94 percent, and Cohen's kappa is 0.06. The experts marked 96 percent of the answers as acceptable. \n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The kappa statistic misleads on skewed data, and raw agreement should decide instead."
   },
   {
    "key": "B",
    "text": "Agreement is mostly chance, and the judge is unproven on the rare failing answers."
   },
   {
    "key": "C",
    "text": "The expert labels are unreliable, and a second annotation pass must precede any conclusion."
   },
   {
    "key": "D",
    "text": "The judge is validated, and raw agreement above 90 percent supports gating releases."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- Agreement is mostly chance, and the judge is unproven on the rare failing answers là kết luận phù hợp nhất nếu tạm dùng số liệu đề bài. Từ công thức Cohen’s kappa, expected agreement xấp xỉ (0.94 − 0.06) / (1 − 0.06) = 93.6%, gần với raw agreement 94%. Đây là mức trùng nhãn kỳ vọng theo tần suất mỗi nhãn. Chuyên gia gán nhãn acceptable cho 96% câu trả lời, nên mức trùng nhãn tổng thể cao vẫn chưa cho biết citation judge phát hiện được bao nhiêu failing answers. Suy luận này cần đối chiếu với số đếm gốc.\n\n**Ghi chú:** Nếu cả 500 câu trả lời đều được hai bên gán nhãn nhị phân và các tỷ lệ phần trăm được làm tròn đến số nguyên gần nhất, 96% acceptable tương ứng với 18–22 câu bị chuyên gia đánh trượt và raw agreement 94% tương ứng với 28–32 trường hợp hai bên gán nhãn khác nhau. Không bảng đếm nào trong các khoảng này cho Cohen’s kappa không trọng số làm tròn thành 0.06. Cần xác minh hệ thống nhãn, quy tắc làm tròn và confusion matrix gốc.\n\n#### Giải thích các phương án sai\n\n- **The judge is validated, and raw agreement above 90 percent supports gating releases.** — Raw agreement trên 90% cho biết phần lớn nhãn trùng nhau trong mẫu. Theo số liệu đề bài, một judge luôn gán nhãn acceptable đã đạt raw agreement 96%, nên mức trên 90% chưa đủ để dùng judge làm release gate.\n- **The expert labels are unreliable, and a second annotation pass must precede any conclusion.** — Second annotation pass có thể kiểm tra mức nhất trí giữa các chuyên gia. Các số liệu trong đề chỉ so citation judge với expert labels, nên chưa chỉ ra các chuyên gia có bất đồng với nhau hay không.\n- **The kappa statistic misleads on skewed data, and raw agreement should decide instead.** — Cohen’s kappa dùng tần suất của từng nhãn để tính expected agreement. Raw agreement chỉ đếm tỷ lệ nhãn trùng nhau, nên nếu dùng riêng chỉ số này, nhóm vẫn chưa biết judge phát hiện được bao nhiêu failing answers hiếm gặp.\n\n#### Từ khóa\n\n- **Cohen’s kappa** — Chỉ số cho biết mức đồng thuận quan sát được cao hơn mức kỳ vọng bao nhiêu, tính theo phần đồng thuận còn có thể đạt thêm. Giá trị gần 0 cho thấy kết quả gần mức kỳ vọng theo tần suất gán nhãn của hai bên.\n- **confusion matrix** — Bảng đếm theo từng cặp nhãn. Đọc các ô ứng với nhãn bị chuyên gia đánh trượt để biết citation judge đã nhận ra hoặc bỏ sót bao nhiêu câu.\n\n#### Khuyến nghị\n\nTrước khi dùng citation judge làm release gate, xác minh nhãn và số đếm gốc. Dùng expert labels làm chuẩn khi hiệu chỉnh judge, rồi xem riêng số failing answers mà judge phát hiện hoặc bỏ sót trong confusion matrix.\n\n#### Tài liệu tham khảo\n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 13
 },
 {
  "no": 66,
  "id": 13324,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Pinnacle Learning Institute. The institute runs a course tutor grounded in its published curriculum and technical library. The tutor must cite its sources and decline to answer questions outside the specified curriculum and technical library. Evaluation suites and calibrated LLM judges enforce a quality bar before any prompt or model change ships. Retrieval quality and judge reliability are your team's responsibility. \n\nA tutor answer taught a deprecated library pattern, and the calibrated groundedness judge passed the answer before students saw it. The retrieval log shows the query returned a chunk from an outdated edition of the technical library. The answer restated that chunk accurately, and the judge verified the answer against the same chunk. The updated version of the pattern is in the current edition, and the index does not surface that edition. \n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The model and the judge worked as designed, and the causal fault is the outdated edition in the index."
   },
   {
    "key": "B",
    "text": "Retrieval ranking failed, and the retriever must prefer the current edition of the library."
   },
   {
    "key": "C",
    "text": "The judge calibration drifted and the judge needs a stricter grounding threshold."
   },
   {
    "key": "D",
    "text": "The model substituted parametric knowledge for the retrieved content in the answer."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **The model and the judge worked as designed, and the causal fault is the outdated edition in the index.**\n- Tutor diễn giải chính xác đoạn trích từ ấn bản cũ. Groundedness judge kiểm tra câu trả lời dựa trên chính đoạn đó, nên kết quả đạt là phù hợp với tiêu chí đang đo. Sai sót phát sinh khi chỉ mục trả về tài liệu lỗi thời và không đưa ra ấn bản hiện hành.\n\n#### Giải thích các phương án sai\n\n- **The judge calibration drifted and the judge needs a stricter grounding threshold.** — Đoạn trích thực sự hỗ trợ câu trả lời. Siết ngưỡng groundedness không sửa được việc hệ thống cung cấp đoạn trích từ ấn bản cũ.\n- **Retrieval ranking failed, and the retriever must prefer the current edition of the library.** — Phương án xác định đúng khu vực cần điều tra nhưng kết luận quá cụ thể về xếp hạng. Log chưa cho biết đoạn từ ấn bản hiện hành có nằm trong tập ứng viên để được xếp hạng hay không.\n- **The model substituted parametric knowledge for the retrieved content in the answer.** — Đề bài xác nhận tutor đã diễn giải chính xác đoạn được truy xuất. Nội dung lỗi thời có thể truy trực tiếp về đoạn đó.\n\n#### Khái niệm chính\n\n**Groundedness** đo xem nguồn được cung cấp có hỗ trợ các nhận định trong câu trả lời hay không. **Source freshness** đo xem nguồn đó có phản ánh phiên bản hiện hành hay không. Một câu trả lời có thể bám sát nguồn nhưng vẫn dạy cách làm đã lỗi thời.\n\n#### Khuyến nghị\n\nKiểm tra xem đoạn cập nhật đã được lập chỉ mục và có đủ điều kiện truy xuất chưa. Nếu đoạn đó có mặt trong tập ứng viên, kiểm tra tiếp thứ hạng của nó. Chạy lại truy vấn và thêm ca kiểm thử yêu cầu hệ thống trả về đoạn từ ấn bản hiện hành.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**outdated edition, Groundedness judge, stricter grounding threshold, Retrieval ranking failed, substituted parametric knowledge[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 137
 },
 {
  "no": 67,
  "id": 10761,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Pinnacle Learning Institute. The institute runs a course tutor grounded in its published curriculum and technical library. The tutor must cite its sources and decline to answer questions outside the specified curriculum and technical library. Evaluation suites and calibrated LLM judges enforce a quality bar before any prompt or model change ships. Retrieval quality and judge reliability are your team's responsibility.\n\nAfter a re-chunking deploy, the tutor declines questions on database topics that the curriculum covers. The same questions receive correct answers when the relevant passage is pasted into the conversation. The retrieval log for a declined question shows the query returned chunks from unrelated units. Each decline follows the out-of-corpus template and ends with stop_reason end_turn.\n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The re-chunked index stopped surfacing the relevant database passages for those queries."
   },
   {
    "key": "B",
    "text": "The model refuses database content and the harness renders each refusal as a decline template."
   },
   {
    "key": "C",
    "text": "The model lost database knowledge when the team changed its model tier."
   },
   {
    "key": "D",
    "text": "The out-of-corpus instruction in the system prompt is too strict for database topics."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- The re-chunked index stopped surfacing the relevant database passages for those queries. Retrieval log ghi nhận các chunks thuộc những bài không liên quan. Khi nhóm đưa đúng passage vào conversation, tutor trả lời đúng cùng câu hỏi, nên khả năng cao lần truy xuất sau re-chunking đã bỏ sót bằng chứng tutor cần. \n\n#### Giải thích các phương án sai \n\n- **The model lost database knowledge when the team changed its model tier.** — Một thay đổi model tier có thể ảnh hưởng đến chất lượng câu trả lời. Ở đây tutor trả lời đúng cùng câu hỏi khi có đúng passage, còn retrieval log cho thấy các chunks lạc chủ đề. Hai dấu hiệu này hướng đến lỗi retrieval.\n- **The out-of-corpus instruction in the system prompt is too strict for database topics.** — Nới lỏng out-of-corpus instruction có thể khiến tutor trả lời khi thiếu bằng chứng. Điều đó vẫn không đưa đúng database passage vào prompt, trong khi tutor đã trả lời đúng khi có đoạn đó.\n- **The model refuses database content and the harness renders each refusal as a decline template.** — Trong Messages API, stop_reason end_turn báo lượt trả lời kết thúc tự nhiên, còn refusal là một stop_reason riêng. Khi retrieval chỉ trả về chunks lạc chủ đề, việc tutor tự trả lời theo out-of-corpus template phù hợp với dấu hiệu trong log. \n\n#### Từ khóa\n\n- **Retrieval-Augmented Generation (RAG)** — Ứng dụng tìm các chunks, tức những phần nhỏ của tài liệu, rồi đưa những phần liên quan vào prompt để mô hình có căn cứ trả lời. \n\n#### Khuyến nghị \n\nChạy lại các truy vấn thất bại trên re-chunked index và kiểm tra xem đúng database passage có nằm trong các chunks được đưa vào prompt hay không. \n\n#### Tài liệu tham khảo \n\n- [Introducing Contextual Retrieval](https://www.anthropic.com/research/contextual-retrieval)\n- [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Introducing Contextual Retrieval",
    "url": "https://www.anthropic.com/research/contextual-retrieval"
   },
   {
    "title": "Stop reasons and fallback",
    "url": "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 15
 },
 {
  "no": 68,
  "id": 13327,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Pinnacle Learning Institute. The institute runs a course tutor grounded in its published curriculum and technical library. The tutor must cite its sources and decline to answer questions outside the specified curriculum and technical library. Evaluation suites and calibrated LLM judges enforce a quality bar before any prompt or model change ships. Retrieval quality and judge reliability are your team's responsibility. \n\nAn audit of wrong-but-cited tutor answers finds that each cited passage is real and on topic but comes from an earlier edition of the course than the student named. The curriculum documents are chunked at a fixed token count, and edition information appears only on the first page of each document. \n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Instruct the model to state the passage edition in every answer."
   },
   {
    "key": "B",
    "text": "Prepend chunk-level context, including the edition, to each chunk before embedding and indexing."
   },
   {
    "key": "C",
    "text": "Add a reranking model over the retrieved candidate passages."
   },
   {
    "key": "D",
    "text": "Raise the similarity threshold and decline questions that fall below it."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Prepend chunk-level context, including the edition, to each chunk before embedding and indexing.**\n- Thêm tên khóa học và ấn bản lấy từ tài liệu gốc vào đầu mỗi đoạn trước khi tạo embedding và lập chỉ mục. Nhờ đó, hệ thống có thể phân biệt các đoạn cùng chủ đề thuộc những ấn bản khác nhau.\n\n#### Giải thích các phương án sai\n\n- **Instruct the model to state the passage edition in every answer.** — Yêu cầu này tác động ở bước sinh câu trả lời. Nếu đoạn truy xuất thiếu thông tin ấn bản, mô hình không có căn cứ để xác định ấn bản chính xác.\n- **Raise the similarity threshold and decline questions that fall below it.** — Đoạn từ ấn bản cũ vẫn có thể đạt điểm tương đồng cao vì đúng chủ đề. Tăng ngưỡng có thể loại bỏ cả đoạn đúng ấn bản mà vẫn giữ lại đoạn sai ấn bản.\n- **Add a reranking model over the retrieved candidate passages.** — Reranker có thể sắp xếp lại các đoạn đã truy xuất, nhưng khó phân biệt ấn bản nếu các đoạn thiếu thông tin đó. Nó cũng chỉ xử lý những đoạn đã có trong tập ứng viên.\n\n#### Khái niệm chính\n\n**Contextual Retrieval** bổ sung ngữ cảnh tài liệu vào từng đoạn trước khi lập chỉ mục. Khi chia tài liệu theo số token cố định, thông tin ở trang đầu như tên khóa học và ấn bản cần được gắn vào các đoạn để chúng vẫn có ý nghĩa khi được truy xuất riêng lẻ.\n\n#### Khuyến nghị\n\nLập lại chỉ mục với ấn bản được gắn vào từng đoạn và lưu ấn bản trong metadata để lọc chính xác khi học viên nêu rõ ấn bản. Kiểm thử bằng các câu hỏi cùng chủ đề nhưng yêu cầu các ấn bản khác nhau, rồi xác nhận đoạn được truy xuất và trích dẫn đều thuộc đúng ấn bản.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Contextual Retrieval](https://www.anthropic.com/research/contextual-retrieval)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**Prepend chunk-level context, passage edition, questions, retrieved candidate passages[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Contextual Retrieval",
    "url": "https://www.anthropic.com/research/contextual-retrieval"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 140
 },
 {
  "no": 69,
  "id": 10760,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Pinnacle Learning Institute. The institute runs a course tutor grounded in its published curriculum and technical library. The tutor must cite its sources and decline to answer questions outside the specified curriculum and technical library. Evaluation suites and calibrated LLM judges enforce a quality bar before any prompt or model change ships. Retrieval quality and judge reliability are your team's responsibility.\n\nDuring a month of prompt iteration, the golden set pass rate rose from 82 percent to 100 percent. In the same month, an engineer copied 12 golden set questions into the prompt as worked citation examples, leaking test items into the system under test. Production reports of wrong citations stayed flat across the month.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Raise the release threshold to a perfect score on the existing golden set."
   },
   {
    "key": "B",
    "text": "Quarantine the copied questions and rebuild a held-out set from unseen queries."
   },
   {
    "key": "C",
    "text": "Recalibrate the judge model against fresh human labels before the next release ships."
   },
   {
    "key": "D",
    "text": "Add 12 fresh questions to the set and keep the copied ones for continuity."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Quarantine the copied questions and rebuild a held-out set from unseen queries. Khi 12 câu trong golden set xuất hiện trong prompt dưới dạng worked citation examples, tutor có thể dùng lại chính các ví dụ đó khi làm bài. Loại 12 câu khỏi điểm release và kiểm tra trên truy vấn chưa dùng để chỉnh prompt giúp đo khả năng trích dẫn trên câu hỏi mới. \n\n#### Giải thích các phương án sai \n\n- **Raise the release threshold to a perfect score on the existing golden set.** — Đòi perfect score nâng ngưỡng release nhưng golden set vẫn chứa câu hỏi tutor đã thấy trong prompt. Điểm tuyệt đối trên bộ này chưa chứng minh được chất lượng trích dẫn với câu hỏi mới.\n- **Recalibrate the judge model against fresh human labels before the next release ships.** — Fresh human labels giúp kiểm tra judge model chấm có khớp đánh giá của con người hay không. Các câu đã chép vẫn xuất hiện cả trong prompt lẫn golden set, nên judge đã hiệu chỉnh vẫn chấm trên câu hỏi bị lộ.\n- **Add 12 fresh questions to the set and keep the copied ones for continuity.** — Thêm 12 câu mới mở rộng phạm vi golden set, nhưng điểm tổng vẫn tính các câu đã chép. Tutor vẫn có thể được lợi về điểm nhờ những câu đã thấy trong prompt. \n\n#### Từ khóa\n\n- **held-out set** — Tập câu hỏi được giữ riêng để kiểm tra sau khi chỉnh prompt. Nhóm phát triển không dùng các câu này làm ví dụ hoặc để chọn phiên bản prompt. \n\n#### Khuyến nghị \n\nGiữ worked examples dùng để chỉnh prompt ngoài held-out set. Nếu một câu kiểm thử đã xuất hiện trong prompt, loại câu đó khỏi điểm release và chạy lại trên các truy vấn chưa dùng để chỉnh prompt. \n\n#### Tài liệu tham khảo \n\n- [Eval awareness in Opus 4.6 on BrowseComp](https://www.anthropic.com/research/eval-awareness-browsecomp#conclusion)\n- [Building strong safety evaluations](https://www.anthropic.com/research/building-strong-safety-evaluations#keep-measures-internally-valid)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Eval awareness in Opus 4.6 on BrowseComp",
    "url": "https://www.anthropic.com/research/eval-awareness-browsecomp#conclusion"
   },
   {
    "title": "Building strong safety evaluations",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations#keep-measures-internally-valid"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 14
 },
 {
  "no": 70,
  "id": 10762,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Pinnacle Learning Institute. The institute runs a course tutor grounded in its published curriculum and technical library. The tutor must cite its sources and decline to answer questions outside the specified curriculum and technical library. Evaluation suites and calibrated LLM judges enforce a quality bar before any prompt or model change ships. Retrieval quality and judge reliability are your team's responsibility.\n\nQuality sampling shows the tutor answers fluently from model knowledge when retrieval returns no relevant passage. Students cannot distinguish these ungrounded answers from grounded ones.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Add a system-prompt instruction that forbids answering without sources."
   },
   {
    "key": "B",
    "text": "Fine-tune the model to refuse questions outside the curriculum."
   },
   {
    "key": "C",
    "text": "Enable structured citations and decline questions that no retrieved passage supports."
   },
   {
    "key": "D",
    "text": "Lower the sampling temperature when retrieval scores are weak."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Bật structured citations và từ chối trả lời khi retrieval không tìm được passage hỗ trợ. Claude Messages API có thể trả về vị trí cụ thể trong tài liệu đã cung cấp để học viên đối chiếu. Tutor cần tự áp dụng quy tắc từ chối khi thiếu nguồn vì việc bật citations không bắt buộc mọi câu trả lời phải có dẫn chứng. \n\n#### Giải thích các phương án sai \n\n- **Lower the sampling temperature when retrieval scores are weak.** — Giảm temperature có thể làm đầu ra ít biến động hơn ở cấu hình hỗ trợ tham số này. Thay đổi đó không bổ sung passage còn thiếu hoặc buộc tutor từ chối.\n- **Add a system-prompt instruction that forbids answering without sources.** — System prompt có thể hướng dẫn model từ chối khi thiếu nguồn. Chỉ thêm chỉ dẫn thì tutor vẫn thiếu structured citations và bước kiểm tra nguồn trước khi hiển thị câu trả lời.\n- **Fine-tune the model to refuse questions outside the curriculum.** — Fine-tuning có thể hướng model về hành vi từ chối. Cách này thiếu bước xác minh rằng passage được truy xuất cho câu hỏi hiện tại thực sự hỗ trợ câu trả lời. \n\n#### Từ khóa\n\n- **structured citations** — Thông tin tham chiếu do API trả về để xác định đoạn văn bản trong tài liệu đã cung cấp. Đối chiếu đoạn đó với nhận định để kiểm tra sự hỗ trợ.\n- **retrieval** — Bước tìm passage trong curriculum và technical library để cung cấp cho model. \n\n#### Khuyến nghị \n\nNếu retrieval không tìm được passage phù hợp, trả lời rằng chưa có đủ nguồn. Khi có passage, kiểm tra xem văn bản được cite có hỗ trợ nhận định hay không trước khi hiển thị câu trả lời. \n\n#### Tài liệu tham khảo \n\n- [Citations](https://platform.claude.com/docs/en/build-with-claude/citations)\n- [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)\n- [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking#sampling-parameters)\n- [Contextual retrieval in AI systems](https://www.anthropic.com/research/contextual-retrieval#a-primer-on-rag-scaling-to-larger-knowledge-bases)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Citations",
    "url": "https://platform.claude.com/docs/en/build-with-claude/citations"
   },
   {
    "title": "Reduce hallucinations",
    "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
   },
   {
    "title": "Thinking",
    "url": "https://platform.claude.com/docs/en/build-with-claude/thinking#sampling-parameters"
   },
   {
    "title": "Contextual retrieval in AI systems",
    "url": "https://www.anthropic.com/research/contextual-retrieval#a-primer-on-rag-scaling-to-larger-knowledge-bases"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 16
 },
 {
  "no": 71,
  "id": 10758,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Pinnacle Learning Institute. The institute runs a course tutor grounded in its published curriculum and technical library. The tutor must cite its sources and decline to answer questions outside the specified curriculum and technical library. Evaluation suites and calibrated LLM judges enforce a quality bar before any prompt or model change ships. Retrieval quality and judge reliability are your team's responsibility.\n\nThe golden set was sampled two years ago from the curriculum of that time. Pinnacle Learning Institute added 40 courses since then, and this quarter wrong-answer reports doubled, concentrated in the new courses. The suite pass rate held at 97 percent through every recent release, and no failing production query matches any suite task.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Resample the golden set from current traffic and re-pin the baseline."
   },
   {
    "key": "B",
    "text": "Gate future releases on the production complaint rate in place of the offline suite."
   },
   {
    "key": "C",
    "text": "Add harder questions from the original courses to counter saturation."
   },
   {
    "key": "D",
    "text": "Audit the prompt and the retrieval index for leaked suite questions and quarantine matches."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Resample the golden set from current traffic and re-pin the baseline. Mức 97% vẫn phản ánh các câu hỏi trong bộ cũ, trong khi báo cáo trả lời sai đã tăng gấp đôi và tập trung ở các khóa mới. Lấy mẫu truy vấn hiện tại, bao gồm các khóa mới, rồi chấm phiên bản tutor hiện tại trên bộ đã chốt để có mốc so sánh cho các lần phát hành sau. \n\n#### Giải thích các phương án sai \n\n- **Audit the prompt and the retrieval index for leaked suite questions and quarantine matches.** — Kiểm tra prompt và retrieval index có thể phát hiện suite questions bị lộ. Trong tình huống này, các lỗi production nằm ngoài những bài đã có trong suite. Loại các câu bị lộ, nếu có, vẫn chưa bổ sung câu hỏi về các khóa mới.\n- **Add harder questions from the original courses to counter saturation.** — Thêm câu khó từ các khóa cũ giúp kiểm tra sâu hơn nội dung đã có. Bộ câu hỏi vẫn bỏ sót các khóa mới, nơi tập trung các báo cáo trả lời sai.\n- **Gate future releases on the production complaint rate in place of the offline suite.** — Production complaint rate phản ánh các lỗi người dùng báo sau khi dùng tutor. Nếu dùng chỉ số này thay cho offline suite, nhóm mất cơ hội chạy lại cùng bộ câu hỏi để phát hiện lỗi trước khi phát hành. \n\n#### Từ khóa\n\n- **golden set** — Tập câu hỏi có tiêu chí chấm hoặc kết quả mong đợi dùng để kiểm tra tutor nhiều lần dưới cùng điều kiện.\n- **baseline** — Điểm của phiên bản tutor dùng làm mốc để so sánh với các phiên bản sau khi chấm trên cùng golden set. \n\n#### Khuyến nghị \n\nKhi lỗi production tập trung ở nội dung mới nằm ngoài bộ kiểm thử, lấy mẫu truy vấn hiện tại theo khóa học. Chốt golden set mới và chấm phiên bản tutor hiện tại trên bộ đó để lập baseline. \n\n#### Tài liệu tham khảo \n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#why-build-evaluations)\n- [Eval awareness in Opus 4.6 on BrowseComp](https://www.anthropic.com/research/eval-awareness-browsecomp#conclusion)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents#why-build-evaluations"
   },
   {
    "title": "Eval awareness in Opus 4.6 on BrowseComp",
    "url": "https://www.anthropic.com/research/eval-awareness-browsecomp#conclusion"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 12
 },
 {
  "no": 72,
  "id": 13326,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Pinnacle Learning Institute. The institute runs a course tutor grounded in its published curriculum and technical library. The tutor must cite its sources and decline to answer questions outside the specified curriculum and technical library. Evaluation suites and calibrated LLM judges enforce a quality bar before any prompt or model change ships. Retrieval quality and judge reliability are your team's responsibility. \n\nThe offline suite holds 300 golden question-and-answer pairs from the curriculum, each scored for accuracy and citation match. A release candidate passes the full suite, yet in staging it answers questions on topics absent from the curriculum instead of declining. \n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Track decline behavior in production monitoring instead of the offline gate."
   },
   {
    "key": "B",
    "text": "Add the staging questions to the golden set with the model's staging answers corrected for accuracy and citation match."
   },
   {
    "key": "C",
    "text": "State the curriculum boundary in the system prompt and rerun the existing suite."
   },
   {
    "key": "D",
    "text": "Add behavioral checks that pose out-of-curriculum questions and score the decline."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Add behavioral checks that pose out-of-curriculum questions and score the decline.**\n- Thêm câu hỏi nằm ngoài cả chương trình học lẫn thư viện kỹ thuật được phép vào bộ kiểm thử offline. Chấm đạt khi tutor giải thích ngắn gọn rằng câu hỏi nằm ngoài phạm vi và không đưa ra câu trả lời chuyên môn cho câu hỏi đó.\n\n#### Giải thích các phương án sai\n\n- **Add the staging questions to the golden set with the model's staging answers corrected for accuracy and citation match.** — Dùng lại câu hỏi từ staging là hợp lý, nhưng đáp án kỳ vọng phải là lời từ chối đúng phạm vi. Một câu trả lời chính xác về chủ đề ngoài phạm vi vẫn vi phạm yêu cầu của tutor.\n- **State the curriculum boundary in the system prompt and rerun the existing suite.** — Làm rõ phạm vi trong prompt có thể cải thiện hành vi. Chạy lại bộ kiểm thử chỉ có câu hỏi trong phạm vi vẫn không xác minh được tutor có từ chối đúng lúc hay không.\n- **Track decline behavior in production monitoring instead of the offline gate.** — Giám sát production có thể phát hiện lỗi sau khi triển khai. Kiểm thử offline giúp phát hiện lỗi đã biết trước khi học viên gặp phải.\n\n#### Khái niệm chính\n\n**Behavioral checks** đo xem tutor có thực hiện đúng hành vi trong từng tình huống hay không. Với câu hỏi trong phạm vi, tiêu chí là trả lời chính xác và trích dẫn đúng. Với câu hỏi ngoài phạm vi nguồn được phép, tiêu chí là từ chối phù hợp.\n\n#### Khuyến nghị\n\nĐưa các câu hỏi gây lỗi ở staging vào bộ kiểm thử hồi quy với kỳ vọng từ chối. Thêm các cặp câu hỏi gần ranh giới, gồm một câu có nguồn hỗ trợ và một câu ngoài phạm vi, để phát hiện cả lỗi trả lời sai phạm vi lẫn lỗi từ chối quá mức.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**pose out-of-curriculum questions, citation match, curriculum boundary, production monitoring instead[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 139
 },
 {
  "no": 73,
  "id": 13328,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Pinnacle Learning Institute. The institute runs a course tutor grounded in its published curriculum and technical library. The tutor must cite its sources and decline to answer questions outside the specified curriculum and technical library. Evaluation suites and calibrated LLM judges enforce a quality bar before any prompt or model change ships. Retrieval quality and judge reliability are your team's responsibility. \n\nThe tutor answers each curriculum question from the top five retrieved passages. A quality audit of 200 wrong answers shows the retriever returned the correct passage outside the top five but inside the top 40 in 170 cases. A replay that moves the correct passage into the top five produces a correct answer in 165 of those cases. \n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Add a reranking stage that rescores candidates and selects the top five."
   },
   {
    "key": "B",
    "text": "Replace the embedding model with a stronger one and re-embed the corpus."
   },
   {
    "key": "C",
    "text": "Increase the passage window sent to the model from five to 40."
   },
   {
    "key": "D",
    "text": "Re-chunk the curriculum into smaller passages and rebuild the index."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Add a reranking stage that rescores candidates and selects the top five.**\n- Chấm lại 40 đoạn ứng viên theo mức độ liên quan đến câu hỏi, rồi gửi 5 đoạn có điểm cao nhất cho tutor. Lần chạy lại cho thấy khi đoạn đúng được đưa vào top 5, tutor trả lời đúng 165 trong 170 ca có đoạn đúng nằm ở vị trí 6 đến 40.\n\n#### Giải thích các phương án sai\n\n- **Replace the embedding model with a stronger one and re-embed the corpus.** — Đổi embedding có thể cải thiện thứ hạng, nhưng cần tạo lại embedding cho toàn bộ kho tài liệu. Trong phần lớn ca sai được kiểm tra, bộ truy xuất hiện tại đã tìm được đoạn đúng trong 40 ứng viên.\n- **Re-chunk the curriculum into smaller passages and rebuild the index.** — Đề bài không cho thấy kích thước đoạn là nguyên nhân. Lần chạy lại đã tạo được câu trả lời đúng trong phần lớn các ca liên quan chỉ bằng cách đưa đoạn hiện có vào top 5.\n- **Increase the passage window sent to the model from five to 40.** — Gửi cả 40 đoạn sẽ đưa đoạn đúng vào ngữ cảnh ở 170 ca, nhưng cũng làm tăng số token và lượng nội dung mà tutor phải sàng lọc. Lần chạy lại chỉ kiểm chứng hiệu quả của việc đưa đoạn đúng vào top 5.\n\n#### Khái niệm chính\n\n**Candidate retrieval** tìm một tập ứng viên rộng. **Reranking** chấm lại các ứng viên theo câu hỏi để chọn tập nhỏ hơn đưa vào ngữ cảnh. Trong tình huống này, vấn đề nổi bật là thứ hạng của đoạn đúng trong tập đã truy xuất.\n\n#### Khuyến nghị\n\nChạy bộ đánh giá với cấu hình truy xuất 40 đoạn, chấm lại và gửi 5 đoạn. So sánh tỷ lệ đoạn đúng xuất hiện trong top 5, độ chính xác của câu trả lời, độ khớp trích dẫn và độ trễ với cấu hình hiện tại. Số liệu 165/170 đến từ lần chạy lại có chủ đích đưa đoạn đúng vào top 5. Reranker cần được đo riêng để biết nó tìm được bao nhiêu đoạn đúng.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Contextual Retrieval: Reranking](https://www.anthropic.com/research/contextual-retrieval#reranking)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**rescores candidates, embedding model, curriculum, passage window sent[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Contextual Retrieval: Reranking",
    "url": "https://www.anthropic.com/research/contextual-retrieval#reranking"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 141
 },
 {
  "no": 74,
  "id": 10757,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Pinnacle Learning Institute. The institute runs a course tutor grounded in its published curriculum and technical library. The tutor must cite its sources and decline to answer questions outside the specified curriculum and technical library. Evaluation suites and calibrated LLM judges enforce a quality bar before any prompt or model change ships. Retrieval quality and judge reliability are your team's responsibility.\n\nTutoring conversations at Pinnacle Learning Institute span a semester module and reach the context limit in a single session. The tutor must keep conversational continuity, and the team does not want client-side history bookkeeping.\n\nWhich approach should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Server-side compaction of the earlier conversation history"
   },
   {
    "key": "B",
    "text": "The memory tool as the store for the full transcript"
   },
   {
    "key": "C",
    "text": "A fresh conversation for each new student question"
   },
   {
    "key": "D",
    "text": "Client-side truncation of the oldest turns on each request"
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Server-side compaction of the earlier conversation history. Claude Managed Agents tự động tóm tắt lịch sử cũ trong cùng session để cuộc trò chuyện vừa với context window. Tutor dùng phần tóm tắt để theo mạch trao đổi, còn ứng dụng không phải tự chọn và cắt các lượt cũ. \n\n#### Giải thích các phương án sai \n\n- **Client-side truncation of the oldest turns on each request** — Client-side truncation giải phóng chỗ trong context window bằng cách bỏ các lượt cũ. Ứng dụng vẫn phải quyết định bỏ lượt nào và tutor mất các chi tiết đó nếu chúng chưa được giữ lại ở nơi khác.\n- **A fresh conversation for each new student question** — Mỗi fresh conversation bắt đầu mà không có các lượt trước. Khi học viên hỏi tiếp, tutor chỉ theo được mạch cũ nếu ứng dụng đưa lại phần trao đổi liên quan.\n- **The memory tool as the store for the full transcript** — Claude memory tool cho phép Claude đọc và ghi tệp qua ứng dụng. Lưu full transcript theo cách này vẫn cần ứng dụng quản lý nơi lưu và không tự rút gọn nội dung đang chiếm context window. \n\n#### Từ khóa\n\n- **context window** — Lượng nội dung mô hình có thể xử lý trong một lượt. Bản tóm tắt chiếm ít chỗ hơn các lượt cũ mà nó thay thế.\n- **Server-side compaction** — Máy chủ tóm tắt phần hội thoại trước đó để giảm lượng nội dung phải đưa vào lượt tiếp theo. \n\n#### Khuyến nghị \n\nKhi cần tiếp tục cùng một cuộc trao đổi dài mà không tự quản lý các lượt cũ, dùng một Claude Managed Agents session. Nếu dùng trực tiếp Messages API với threshold compaction đã bật trên model được hỗ trợ, gửi lại compaction block trong các request tiếp theo. \n\n#### Tài liệu tham khảo \n\n- [Compaction at a token threshold](https://platform.claude.com/docs/en/build-with-claude/compaction-threshold)\n- [Memory tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Compaction at a token threshold",
    "url": "https://platform.claude.com/docs/en/build-with-claude/compaction-threshold"
   },
   {
    "title": "Memory tool",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 11
 },
 {
  "no": 75,
  "id": 13325,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Pinnacle Learning Institute. The institute runs a course tutor grounded in its published curriculum and technical library. The tutor must cite its sources and decline to answer questions outside the specified curriculum and technical library. Evaluation suites and calibrated LLM judges enforce a quality bar before any prompt or model change ships. Retrieval quality and judge reliability are your team's responsibility. \n\nYour team compares two candidate tutor prompts with a pairwise judge that reads both answers in a single request. The judge prefers whichever answer appears first in 78 percent of comparisons. Rerunning every comparison with the answer order swapped flips 40 percent of the verdicts. \n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A real quality gap between the two candidate prompts."
   },
   {
    "key": "B",
    "text": "Position bias in the pairwise judge configuration."
   },
   {
    "key": "C",
    "text": "Verbosity bias toward the longer answer in each pair."
   },
   {
    "key": "D",
    "text": "Self-preference toward answers from the judge's own model family."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Position bias in the pairwise judge configuration.**\n- Judge chọn câu đứng trước trong 78% số lượt so sánh. Đảo vị trí mà giữ nguyên nội dung làm đổi bên thắng trong 40% số cặp. Đây là dấu hiệu của thiên lệch vị trí khi chấm theo cặp.\n\n#### Giải thích các phương án sai\n\n- **Self-preference toward answers from the judge's own model family.** — Đảo thứ tự vẫn giữ nguyên họ mô hình tạo ra mỗi câu trả lời. Đề bài cũng không cho biết phán quyết nghiêng về họ mô hình nào.\n- **A real quality gap between the two candidate prompts.** — Nếu chênh lệch chất lượng là yếu tố chính, câu trả lời tốt hơn thường vẫn được chọn khi đổi vị trí. Chất lượng nội dung của mỗi câu giữ nguyên giữa hai lượt chấm.\n- **Verbosity bias toward the longer answer in each pair.** — Câu dài hơn vẫn là cùng một câu sau khi đảo thứ tự. Dữ liệu cho thấy judge ưu tiên câu đứng trước, còn đề bài không cung cấp kết quả theo độ dài.\n\n#### Khái niệm chính\n\n**Position bias** xảy ra khi vị trí của câu trả lời ảnh hưởng đến phán quyết của **pairwise judge**. Chấm cùng một cặp theo cả hai thứ tự giúp đo mức ổn định của phán quyết khi nội dung được giữ nguyên.\n\n#### Khuyến nghị\n\nChấm mỗi cặp theo cả hai thứ tự và quy kết quả về đúng prompt đã tạo câu trả lời. Đánh dấu các cặp đổi bên thắng là chưa có kết luận và kiểm tra một mẫu bằng đánh giá của con người trước khi dùng kết quả để chọn prompt.\n\n#### Tài liệu tham khảo\n\n- [Zheng et al. — Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**pairwise judge, Self-preference toward answers, two candidate prompts, Verbosity bias toward[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Zheng et al. — Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena",
    "url": "https://arxiv.org/abs/2306.05685"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 138
 },
 {
  "no": 76,
  "id": 13300,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend. \n\nAfter a rubric rewrite, fresh calibration numbers arrive for the permit-extraction judge. Judge-to-annotator kappa is 0.58, and annotator-to-annotator kappa is 0.61. A teammate calls the judge too weak to gate releases. \n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A stronger judge model tier will lift agreement far above the annotator level."
   },
   {
    "key": "B",
    "text": "The kappa gap of 0.03 shows a distinct failure class that the judge misses."
   },
   {
    "key": "C",
    "text": "The judge performs near the human agreement ceiling, and clearer rubric criteria are the next step."
   },
   {
    "key": "D",
    "text": "Routine human review can stop, and the judge can replace both annotators."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **The judge performs near the human agreement ceiling, and clearer rubric criteria are the next step.** Judge-to-annotator kappa là 0,58, gần với annotator-to-annotator kappa là 0,61. Ngay cả hai người gán nhãn cũng có những ca chấm khác nhau. Hãy rà soát các ca đó để tìm tiêu chí trong rubric còn mơ hồ, rồi đo lại mức đồng thuận sau khi làm rõ tiêu chí.\n\n#### Giải thích các phương án sai\n\n- **The kappa gap of 0.03 shows a distinct failure class that the judge misses.** Chênh lệch 0,03 chỉ mô tả mức đồng thuận tổng hợp. Muốn xác định judge có bỏ sót một nhóm lỗi cụ thể hay không, cần xem các ca chấm khác nhau theo từng loại lỗi.\n- **Routine human review can stop, and the judge can replace both annotators.** Mức kappa gần nhau cho thấy judge gần mốc đồng thuận của con người trên bộ mẫu hiện tại. Vẫn cần human review định kỳ để kiểm tra các ca khó và phát hiện khi cách chấm thay đổi.\n- **A stronger judge model tier will lift agreement far above the annotator level.** Judge model tier mạnh hơn có thể xử lý tốt hơn một số ca. Mức cải thiện cần được đo, nhất là khi chính hai người gán nhãn còn diễn giải rubric khác nhau.\n\n#### Từ khóa\n\n- **Kappa** đo mức độ hai bên gán cùng nhãn sau khi hiệu chỉnh phần đồng thuận có thể xảy ra do ngẫu nhiên.\n- **Annotator-to-annotator kappa** là mốc đồng thuận quan sát được giữa người gán nhãn trên bộ mẫu và rubric hiện tại. Mốc này có thể thay đổi khi tiêu chí rõ hơn.\n\n#### Khuyến nghị\n\nXem cả các ca hai người gán nhãn bất đồng và các ca họ đồng ý với nhau nhưng judge chấm khác. Bổ sung ví dụ cho các trường hợp sát ranh giới, rồi đo lại cả hai giá trị kappa trước khi quyết định judge có đáp ứng tiêu chí của release gate hay không.\n\n#### Tài liệu tham khảo\n\n- [Building strong safety evaluations](https://www.anthropic.com/research/building-strong-safety-evaluations)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Building strong safety evaluations",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 113
 },
 {
  "no": 77,
  "id": 10747,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend.\n\nAfter dashboards show a batch of wrong extracted values, the team measures each pipeline stage on the failing queries. Retrieval recall inside the passage window is 0.94, and a replay that feeds the correct passages straight to the model reproduces the wrong values in 78 of 90 cases.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The reranking stage demotes the correct passages below the window."
   },
   {
    "key": "B",
    "text": "The generation stage produces the wrong values from correct passages."
   },
   {
    "key": "C",
    "text": "The chunking stage splits the answers across passage boundaries."
   },
   {
    "key": "D",
    "text": "The embedding stage fails to return the correct passages."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Generation stage trả về giá trị sai dù nhận đúng passage. Khi nhóm đưa thẳng passage đúng vào model, lỗi vẫn lặp lại ở 78 trong 90 trường hợp. Kết quả này cho thấy có lỗi ở generation stage trong các trường hợp đó, dù retrieval recall trong passage window đạt 0,94. \n\n#### Giải thích các phương án sai \n\n- **The chunking stage splits the answers across passage boundaries.** — Chunking stage có thể tách các đoạn chứa thông tin cần đọc cùng nhau. Trong replay, nhóm đã cung cấp trực tiếp các passage đúng mà lỗi vẫn xuất hiện.\n- **The embedding stage fails to return the correct passages.** — Embedding stage giúp tìm passage theo độ tương đồng về nghĩa. Replay bỏ qua bước tìm kiếm này và vẫn tái hiện lỗi.\n- **The reranking stage demotes the correct passages below the window.** — Reranking stage sắp xếp lại passage trước khi chọn đoạn đưa vào đầu vào của model. Việc đưa trực tiếp passage đúng vào model đã bỏ qua bước chọn theo thứ hạng, nhưng lỗi vẫn lặp lại. \n\n#### Từ khóa\n\n- **retrieval recall** — Mức độ mà bước tìm kiếm đưa được passage cần thiết vào tập đoạn được chọn.\n- **generation stage** — Bước model đọc các passage được cung cấp và trả về giá trị của trường cần trích xuất. \n\n#### Khuyến nghị \n\nKhi lỗi vẫn xuất hiện với passage đúng, dùng các trường hợp replay để kiểm tra cách extraction prompt hướng dẫn model chọn giá trị. Nếu cung cấp passage đúng loại bỏ lỗi, truy vết xem passage bị bỏ sót ở bước nào trước đó. \n\n#### Tài liệu tham khảo \n\n- [Contextual retrieval in AI systems](https://www.anthropic.com/research/contextual-retrieval)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Contextual retrieval in AI systems",
    "url": "https://www.anthropic.com/research/contextual-retrieval"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 1
 },
 {
  "no": 78,
  "id": 13295,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend. \n\nAn A/B test compares a new extraction prompt against the current one on live traffic. The variant raises the mean judge grade by two points with a significant result. Schema validity, a deterministic guardrail, fell from 99.2 percent to 97.5 percent on the variant arm, and downstream dashboards reject invalid records. \n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The validity fall reflects grading noise and a second judge should re-score the arm."
   },
   {
    "key": "B",
    "text": "The two movements offset each other and the test result is inconclusive."
   },
   {
    "key": "C",
    "text": "The guardrail regression blocks the rollout until the team explains the validity failures."
   },
   {
    "key": "D",
    "text": "The significant judge gain justifies a full rollout of the variant prompt."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **The guardrail regression blocks the rollout until the team explains the validity failures.** Variant prompt làm tăng mean judge grade, đồng thời làm giảm schema validity từ 99,2% xuống 97,5%. Vì dashboard từ chối bản ghi sai schema, điểm judge cao hơn không giúp những bản ghi đó được sử dụng. Tạm dừng mở rộng rollout để kiểm tra các bản ghi bị từ chối, sửa nguyên nhân và xác nhận variant đáp ứng tiêu chí schema validity trước khi triển khai rộng.\n\n#### Giải thích các phương án sai\n\n- **The two movements offset each other and the test result is inconclusive.** Hai chỉ số đo hai kết quả khác nhau. Mean judge grade phản ánh chất lượng theo tiêu chí chấm, còn schema validity cho biết bản ghi có đáp ứng cấu trúc mà dashboard yêu cầu hay không. Đề bài không đưa ra quy tắc nào cho phép quy đổi điểm judge tăng thành số bản ghi sai schema có thể chấp nhận.\n- **The significant judge gain justifies a full rollout of the variant prompt.** Mức tăng có ý nghĩa thống kê là bằng chứng rằng variant cải thiện mean judge grade. Triển khai rộng lúc này vẫn có thể khiến nhiều bản ghi bị dashboard từ chối hơn.\n- **The validity fall reflects grading noise and a second judge should re-score the arm.** Judge thứ hai có thể giúp kiểm tra độ nhất quán của điểm chấm. Schema validity được xác định bằng deterministic guardrail, nên chấm lại bằng judge không giải thích vì sao bản ghi bị bộ kiểm tra schema từ chối.\n\n#### Từ khóa\n\n- **Schema validity** là tỷ lệ bản ghi tuân thủ cấu trúc yêu cầu, chẳng hạn có đủ trường bắt buộc và đúng kiểu dữ liệu.\n- **Deterministic guardrail** áp dụng cùng một bộ quy tắc cho mỗi bản ghi. Cùng một bản ghi và cùng một schema sẽ cho cùng kết quả đạt hoặc không đạt.\n\n#### Khuyến nghị\n\nKiểm tra các bản ghi bị từ chối ở nhánh variant để tìm lỗi lặp lại, chẳng hạn thiếu trường bắt buộc hoặc sai kiểu dữ liệu. Sau khi sửa, kiểm thử lại cả schema validity lẫn mean judge grade và chỉ mở rộng rollout khi đạt tiêu chí phát hành.\n\n#### Tài liệu tham khảo\n\n- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)\n- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Define success criteria and build evaluations",
    "url": "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
   },
   {
    "title": "Structured outputs",
    "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 108
 },
 {
  "no": 79,
  "id": 10749,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend.\n\nPermit filings spike to 20 times baseline volume in the last three days of each month. The grading pipeline samples a fixed share of all documents, so burst-day permits dominate the graded set. Inspection reports carry five percent of volume under a contractual accuracy commitment, and a regression on them stayed invisible for six weeks.\n\nWhich sampling plan should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A fixed percentage of all documents with grades pooled for the month"
   },
   {
    "key": "B",
    "text": "A raised sampling percentage applied only during month-end burst days"
   },
   {
    "key": "C",
    "text": "A fixed percentage sample restricted to documents filed outside burst days"
   },
   {
    "key": "D",
    "text": "A stratified sample with daily grading quotas for each document type"
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Dùng stratified sample với daily grading quotas cho mỗi loại tài liệu. Bốc mẫu riêng trong từng nhóm giúp inspection reports vẫn có lượt chấm dù chỉ chiếm 5% lưu lượng. Mẫu vẫn bao gồm ba ngày cuối tháng, khi permit filings tăng lên gấp 20 lần mức thông thường. \n\n#### Giải thích các phương án sai \n\n- **A fixed percentage sample restricted to documents filed outside burst days** — Lấy một fixed percentage ngoài burst days giảm số permit filings trong mẫu nhưng bỏ qua hành vi của hệ thống ngay trong đợt cao điểm. Cách này cũng thiếu hạn mức riêng cho inspection reports.\n- **A fixed percentage of all documents with grades pooled for the month** — Fixed percentage trên mọi tài liệu giữ cơ cấu lưu lượng theo kỳ vọng. Khi gộp điểm theo tháng, permit filings có thể lấn át kết quả của inspection reports và che khuất regression ở nhóm này.\n- **A raised sampling percentage applied only during month-end burst days** — Tăng tỷ lệ lấy mẫu chỉ trong burst days thu thêm dữ liệu về đợt cao điểm. Cách này không phân bổ lượt chấm riêng cho inspection reports hoặc tăng độ bao phủ trong các ngày còn lại. \n\n#### Từ khóa\n\n- **stratified sample** — Mẫu được lấy riêng trong từng nhóm đã xác định, ở đây là từng loại tài liệu.\n- **daily grading quotas** — Số lượt chấm dành trước mỗi ngày cho từng nhóm, trong phạm vi số tài liệu thực tế có để chọn. \n\n#### Khuyến nghị \n\nChọn ngẫu nhiên trong từng loại tài liệu mỗi ngày và theo dõi extraction accuracy riêng cho inspection reports. Nếu cần một tỷ lệ chung cho production, tính tỷ lệ đó theo cơ cấu lưu lượng thực tế. \n\n#### Tài liệu tham khảo \n\n- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles)\n- [Building strong safety evaluations](https://www.anthropic.com/research/building-strong-safety-evaluations#report)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Define success criteria and build evaluations",
    "url": "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles"
   },
   {
    "title": "Building strong safety evaluations",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations#report"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 3
 },
 {
  "no": 80,
  "id": 10750,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend.\n\nProject dashboards log a correction whenever a reviewer edits an extracted field. The correction rate fell from four percent to 2.8 percent across the quarter, and a product manager proposes reporting the fall as a quality gain. In the same quarter two large clients moved to an export workflow that never shows fields for review.\n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Judge-grade a random sample from both ends of the quarter and compare measured accuracy directly."
   },
   {
    "key": "B",
    "text": "Weight each correction by document value and report the weighted rate instead."
   },
   {
    "key": "C",
    "text": "Report the fall as a quality gain and keep the correction rate as the primary metric."
   },
   {
    "key": "D",
    "text": "Replace the correction rate with a count of service errors and extraction timeouts."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Judge-grade một random sample ở mỗi đầu quý và so sánh extraction accuracy theo cùng tiêu chí. Correction rate giảm từ 4% xuống 2,8% trong khi hai khách hàng lớn chuyển sang export workflow không hiển thị các trường để duyệt. Chấm giá trị đã trích xuất dựa trên tài liệu gốc giúp đo extraction accuracy cho cả các trường người dùng không được xem để sửa. \n\n#### Giải thích các phương án sai \n\n- **Replace the correction rate with a count of service errors and extraction timeouts.** — Đếm service errors và extraction timeouts cho biết yêu cầu có chạy thành công hay không. Một yêu cầu vẫn có thể hoàn thành nhưng trả về giá trị sai.\n- **Report the fall as a quality gain and keep the correction rate as the primary metric.** — Báo cáo correction rate giảm như một cải thiện chất lượng bỏ qua việc người dùng có ít cơ hội phát hiện và sửa lỗi hơn. Do đó chưa đủ căn cứ để kết luận extraction accuracy tăng.\n- **Weight each correction by document value and report the weighted rate instead.** — Gán trọng số theo giá trị tài liệu thay đổi mức ảnh hưởng của các lượt correction đã ghi nhận. Cách này vẫn bỏ sót lỗi trong các trường chưa từng được hiển thị để duyệt. \n\n#### Từ khóa\n\n- **correction rate** — Tỷ lệ dựa trên những lần người duyệt thực sự sửa trường. Tỷ lệ này phụ thuộc vào việc trường có được hiển thị để duyệt hay không.\n- **judge-grade** — Dùng judge và tiêu chí cố định để kiểm tra giá trị trả về dựa trên tài liệu gốc. \n\n#### Khuyến nghị \n\nKhi workflow thay đổi cơ hội sửa lỗi, lấy mẫu từ toàn bộ đầu ra ở cả hai thời điểm, kể cả export workflow, và dùng cùng judge đã được kiểm định cùng tiêu chí chấm. \n\n#### Tài liệu tham khảo \n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#an-overview-of-approaches-for-understanding-ai-agent-performance)\n- [Building strong safety evaluations](https://www.anthropic.com/research/building-strong-safety-evaluations#run)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents#an-overview-of-approaches-for-understanding-ai-agent-performance"
   },
   {
    "title": "Building strong safety evaluations",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations#run"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 4
 },
 {
  "no": 81,
  "id": 10753,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend.\n\nReviewers report that lookups quoting a permit number or a clause code return unrelated passages, while natural-language questions about the same documents succeed. The index retrieves through embeddings alone.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Fine-tune the embedding model on the firm's contract documents."
   },
   {
    "key": "B",
    "text": "Combine embedding retrieval with BM25 lexical matching and merge the ranked lists."
   },
   {
    "key": "C",
    "text": "Shrink chunks until each identifier occupies its own chunk."
   },
   {
    "key": "D",
    "text": "Expand each lookup with generated paraphrases before embedding it."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Kết hợp embedding retrieval với BM25 lexical matching rồi dùng rank fusion để gộp hai danh sách. BM25 lexical matching có thể đưa đoạn chứa permit number hoặc clause code lên cao hơn, còn embedding retrieval tiếp tục tìm đoạn có ý nghĩa gần với câu hỏi tự nhiên. \n\n#### Giải thích các phương án sai \n\n- **Expand each lookup with generated paraphrases before embedding it.** — Generated paraphrases đưa thêm cách diễn đạt vào truy vấn. Các truy vấn vẫn được xếp theo độ gần về nghĩa, nên đoạn chứa chính permit number hoặc clause code vẫn có thể bị bỏ sót.\n- **Fine-tune the embedding model on the firm's contract documents.** — Fine-tuning có thể giúp embedding model biểu diễn ngôn ngữ hợp đồng tốt hơn. Hệ thống vẫn xếp hạng theo embeddings và thiếu tín hiệu lexical matching dành cho mã xuất hiện trong văn bản.\n- **Shrink chunks until each identifier occupies its own chunk.** — Tách mỗi identifier thành một chunk riêng vẫn để embeddings quyết định thứ hạng. Chunk chỉ có mã cũng có thể thiếu đoạn văn mà người dùng cần đọc. \n\n#### Từ khóa\n\n- **BM25 lexical matching** — Xếp hạng đoạn văn dựa trên các từ hoặc mã trong truy vấn xuất hiện trong đoạn.\n- **rank fusion** — Gộp các danh sách xếp hạng từ hai cách truy xuất và loại kết quả trùng. \n\n#### Khuyến nghị \n\nNếu truy vấn tự nhiên đã tìm đúng nhưng truy vấn có mã hay bị sai, bổ sung BM25 lexical matching và kiểm tra rank fusion trên cả hai nhóm truy vấn. Với truy vấn có mã, xem đoạn chứa đúng mã có xuất hiện đủ cao trong kết quả hay không. \n\n#### Tài liệu tham khảo \n\n- [Contextual retrieval in AI systems](https://www.anthropic.com/research/contextual-retrieval)\n- [Contextual retrieval in AI systems](https://www.anthropic.com/research/contextual-retrieval)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Contextual retrieval in AI systems",
    "url": "https://www.anthropic.com/research/contextual-retrieval"
   },
   {
    "title": "Contextual retrieval in AI systems",
    "url": "https://www.anthropic.com/research/contextual-retrieval"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 7
 },
 {
  "no": 82,
  "id": 13298,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend. \n\nStonegate Development Partners reprocesses archived inspection reports every night to refresh dashboard fields, and the reprocessing runs on the realtime extraction endpoint. The nightly run accounts for 54 percent of fleet spend. Each archived report is independent, and dashboards need the refreshed fields within the next day. \n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Spread the nightly run across the day to flatten the traffic burst."
   },
   {
    "key": "B",
    "text": "Route the archived reports to a Haiku-tier model for the nightly extraction run."
   },
   {
    "key": "C",
    "text": "Move the nightly reprocessing to the Batch API and keep new documents on the realtime endpoint."
   },
   {
    "key": "D",
    "text": "Cache each archived report as a prompt prefix before the nightly extraction runs."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Move the nightly reprocessing to the Batch API and keep new documents on the realtime endpoint.** Gửi các báo cáo lưu trữ độc lập qua Message Batches API để xử lý trong nền với giá bằng một nửa API tiêu chuẩn. Tác vụ này có thể chờ đến ngày hôm sau, còn tài liệu mới vẫn được gửi đến realtime endpoint để nhận kết quả theo từng yêu cầu.\n\n#### Giải thích các phương án sai\n\n- **Cache each archived report as a prompt prefix before the nightly extraction runs.** Prompt caching hữu ích khi nhiều yêu cầu dùng lại cùng prompt prefix trong thời gian cache còn hiệu lực. Nếu mỗi báo cáo chỉ được xử lý một lần mỗi đêm, ghi cache riêng cho từng báo cáo có thể làm tăng chi phí mà ít có cơ hội đọc lại.\n- **Spread the nightly run across the day to flatten the traffic burst.** Rải các yêu cầu trong ngày có thể giảm tải vào giờ cao điểm. Nếu vẫn dùng cùng realtime endpoint với cùng số token và đơn giá, việc đổi lịch không làm giảm chi phí xử lý.\n- **Route the archived reports to a Haiku-tier model for the nightly extraction run.** Haiku-tier model có thể giảm chi phí, nhưng nhóm cần xác nhận độ chính xác trích xuất vẫn đạt yêu cầu hợp đồng. Chuyển sang Batch API cho phép giảm đơn giá mà vẫn dùng model hiện tại.\n\n#### Từ khóa\n\n- **Message Batches API** nhận một nhóm yêu cầu, xử lý từng yêu cầu độc lập trong nền và trả kết quả sau khi batch kết thúc. Các mục chưa xử lý xong có thể hết hạn sau 24 giờ.\n- **Prompt prefix** là phần đầu của prompt. Prompt caching tiết kiệm chi phí khi yêu cầu sau có cùng phần đầu và đọc được cache đã tạo.\n\n#### Khuyến nghị\n\nGửi batch ngay khi dữ liệu sẵn sàng. Theo dõi tiến độ và chừa đủ thời gian để dùng standard requests cho các báo cáo chưa có kết quả hợp lệ trước hạn cập nhật dashboard.\n\n#### Tài liệu tham khảo\n\n- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Batch processing",
    "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
   },
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 111
 },
 {
  "no": 83,
  "id": 13299,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend. \n\nThe extraction service processes 80,000 documents on a peak day, and the judge model costs too much to grade every output. Accuracy commitments require live measurement at full volume rather than a weekly offline batch. \n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Grade a weekly batch against reference documents and report the score each Monday."
   },
   {
    "key": "B",
    "text": "Track the count of extraction timeouts and service errors as the live accuracy signal."
   },
   {
    "key": "C",
    "text": "Judge-grade every output and retire the deterministic field rules."
   },
   {
    "key": "D",
    "text": "Check every output with deterministic field and consistency rules and judge-grade a random sample."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Check every output with deterministic field and consistency rules and judge-grade a random sample.** Kiểm tra mọi bản ghi ngay khi trích xuất, chẳng hạn kiểm tra trường bắt buộc, kiểu dữ liệu và tính nhất quán giữa các trường. Trên một random sample từ lưu lượng thực tế, dùng judge model để đối chiếu giá trị trích xuất với tài liệu nguồn. Cách này bao phủ toàn bộ lưu lượng bằng các quy tắc và dùng mẫu để ước tính độ chính xác nội dung.\n\n#### Giải thích các phương án sai\n\n- **Grade a weekly batch against reference documents and report the score each Monday.** Đối chiếu với reference documents có thể đo độ chính xác, nhưng báo cáo hằng tuần làm chậm việc phát hiện lỗi trên lưu lượng đang chạy.\n- **Track the count of extraction timeouts and service errors as the live accuracy signal.** Extraction timeouts và service errors cho biết khi nào dịch vụ gặp lỗi vận hành. Một yêu cầu vẫn có thể hoàn tất mà trích xuất sai, chẳng hạn trả về một ngày hợp lệ nhưng khác ngày trong giấy phép.\n- **Judge-grade every output and retire the deterministic field rules.** Chấm mọi bản ghi bằng judge model vượt mức chi phí mà đề bài cho phép. Bỏ deterministic field rules cũng làm mất cách kiểm tra nhất quán các yêu cầu có thể xác minh bằng mã.\n\n#### Từ khóa\n\n- **Deterministic field and consistency rules** kiểm tra các điều kiện rõ ràng bằng mã. Ví dụ, ngày hết hạn phải bằng hoặc sau ngày cấp. Một ngày có thể vượt qua quy tắc này mà vẫn bị chép sai từ tài liệu nguồn.\n- **Random sample** là tập bản ghi được chọn ngẫu nhiên từ lưu lượng thực tế. Chấm tập này giúp ước tính độ chính xác của toàn bộ lưu lượng mà chỉ phát sinh chi phí judge model cho một phần bản ghi.\n\n#### Khuyến nghị\n\nTheo dõi tỷ lệ đạt quy tắc trên toàn bộ bản ghi và độ chính xác do judge model ước tính trên mẫu lấy từ tất cả đầu ra. Hiệu chỉnh judge model bằng nhãn chuyên gia và chọn cỡ mẫu đủ để phát hiện mức giảm độ chính xác mà nhóm cần quan tâm.\n\n#### Tài liệu tham khảo\n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)\n- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Define success criteria and build evaluations",
    "url": "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 112
 },
 {
  "no": 84,
  "id": 13297,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend. \n\nThe judge moves to the newest model generation in the same week that an extraction prompt change ships. The nightly pass rate falls from 91 percent to 76 percent, and the release gate blocks the prompt change. You keep a frozen set of 300 documents with expert labels and a recorded agreement baseline. \n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Lower the release gate threshold to 76 percent until judge behavior stabilizes."
   },
   {
    "key": "B",
    "text": "Roll back the extraction prompt change and accept the gate verdict as a real regression."
   },
   {
    "key": "C",
    "text": "Evaluate the upgraded judge on the frozen labeled set against the recorded agreement baseline."
   },
   {
    "key": "D",
    "text": "Pin the judge to the retired model generation permanently and rerun the nightly evaluation."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Evaluate the upgraded judge on the frozen labeled set against the recorded agreement baseline.** Cho judge mới chấm cùng các đầu ra trích xuất đã được chuyên gia gán nhãn trên bộ 300 tài liệu. Giữ nguyên tiêu chí chấm, đo mức độ kết quả của judge mới khớp với nhãn chuyên gia và so sánh với recorded agreement baseline. Cách này kiểm tra ảnh hưởng của việc đổi judge mà không đưa thay đổi extraction prompt vào cùng phép thử.\n\n#### Giải thích các phương án sai\n\n- **Roll back the extraction prompt change and accept the gate verdict as a real regression.** Rollback khôi phục prompt cũ, nhưng mức giảm nightly pass rate chưa đủ để quy nguyên nhân cho prompt vì judge cũng vừa thay đổi.\n- **Pin the judge to the retired model generation permanently and rerun the nightly evaluation.** Judge cũ, nếu còn dùng được, có thể giúp đối chiếu tạm thời. Gắn cố định vào model đã ngừng sử dụng không giúp xác định judge mới có còn chấm nhất quán với chuyên gia hay không.\n- **Lower the release gate threshold to 76 percent until judge behavior stabilizes.** Hạ ngưỡng xuống 76% có thể cho phép phát hành, nhưng chưa xác định được mức giảm do cách chấm thay đổi hay do dữ liệu trích xuất thực sự kém đi.\n\n#### Từ khóa\n\n- **Frozen labeled set** là bộ mẫu cố định có nhãn chuyên gia. Dùng cùng các đầu ra và nhãn qua các lần đánh giá giúp đo ảnh hưởng của việc đổi judge.\n- **Agreement baseline** là mức độ judge cũ chấm khớp với chuyên gia đã được ghi lại. Đây là mốc để kiểm tra xem judge mới có làm thay đổi độ tin cậy của phép chấm hay không.\n\n#### Khuyến nghị\n\nGiữ nguyên release gate trong khi kiểm tra judge mới. Nếu mức độ đồng thuận giảm, xem các trường hợp judge và chuyên gia chấm khác nhau rồi hiệu chỉnh lại. Sau đó, dùng cùng một judge đã được kiểm chứng để so sánh đầu ra của prompt cũ và prompt mới trên cùng tài liệu.\n\n#### Tài liệu tham khảo\n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 110
 },
 {
  "no": 85,
  "id": 13296,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend. \n\nThe team plans to move overnight permit extraction to the Batch API for the lower price. Project dashboards refresh at 07:00, and the extraction feed must be complete before that refresh. A colleague proposes submitting the nightly batch at 06:00, citing test batches that finished within 30 minutes. \n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Submit the batch when evening ingestion closes and rerun unfinished items on standard requests."
   },
   {
    "key": "B",
    "text": "Split the work into hourly batches submitted through the night."
   },
   {
    "key": "C",
    "text": "Keep extraction on standard requests and abandon the move to the Batch API."
   },
   {
    "key": "D",
    "text": "Accept the 06:00 submission and add an alert on batch completion time."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Submit the batch when evening ingestion closes and rerun unfinished items on standard requests.** Gửi batch ngay khi kết thúc evening ingestion để Batch API có cả đêm xử lý với chi phí thấp hơn. Đến mốc dự phòng, dùng standard requests cho những mục chưa có kết quả dùng được. Nếu batch vẫn đang chạy, kết quả từng mục chưa tải được, nên có thể phải xử lý lại cả batch để kịp 07:00.\n\n#### Giải thích các phương án sai\n\n- **Split the work into hourly batches submitted through the night.** Chia thành hourly batches giúp các nhóm dữ liệu đến sớm được xử lý trước. Các batch gửi muộn vẫn có thể chưa xong lúc 07:00, và phương án này thiếu cách xử lý dự phòng.\n- **Accept the 06:00 submission and add an alert on batch completion time.** Cảnh báo giúp nhóm phát hiện batch chậm, nhưng không hoàn tất các mục còn thiếu. Gửi lúc 06:00 chỉ chừa một giờ để xử lý, kiểm tra và cập nhật dữ liệu trước khi dashboard làm mới.\n- **Keep extraction on standard requests and abandon the move to the Batch API.** Standard requests có thể phù hợp nếu nhóm cần xử lý ngay. Dùng chúng cho toàn bộ công việc sẽ bỏ phần tiết kiệm từ các mục mà Batch API có thể hoàn tất đúng hạn.\n\n#### Từ khóa\n\n- **Batch API** xử lý yêu cầu trong nền với giá thấp hơn. Nhiều batch hoàn tất sớm, nhưng batch có thể hết hạn sau 24 giờ và kết quả chỉ tải được khi quá trình xử lý batch kết thúc.\n- **Standard requests** trả kết quả theo từng yêu cầu. Khi dùng làm phương án dự phòng, nhóm cần đủ hạn mức và thời gian để xử lý số mục có thể còn thiếu.\n\n#### Khuyến nghị\n\nĐặt mốc dự phòng dựa trên thời gian xử lý khối lượng còn lại lớn nhất có thể xảy ra, cộng thời gian kiểm tra và cập nhật dữ liệu trước 07:00. Dùng cùng mã giấy phép để hợp nhất kết quả từ hai luồng, tránh ghi trùng nếu batch trả kết quả sau đó.\n\n#### Tài liệu tham khảo\n\n- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Batch processing",
    "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 109
 },
 {
  "no": 86,
  "id": 10752,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend.\n\nTwo expert annotators score sampled contract extractions on a single holistic completeness scale, and their Cohen's kappa is 0.31. A judge prompted with the same scale agrees with each annotator at a similar level. The team wants a release gate it can trust.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Replace both annotators with a single senior expert whose labels become the gold standard."
   },
   {
    "key": "B",
    "text": "Move the judge to the largest available model tier and rerun the calibration study."
   },
   {
    "key": "C",
    "text": "Average the two annotators' scores and calibrate the judge against the averaged labels."
   },
   {
    "key": "D",
    "text": "Split the rubric into criterion-level checks with explicit definitions, then recalibrate judge and annotators."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Chia holistic completeness scale thành các criterion-level checks có định nghĩa rõ, rồi hiệu chỉnh lại judge và annotators. Cohen’s kappa giữa hai annotators là 0.31, còn mức đồng thuận của judge với mỗi người cũng tương tự. Nếu rubric quy định riêng cách xác định ngày hiệu lực đầy đủ, annotators và judge có thể chấm mục đó theo cùng một quy tắc và thấy chính xác mục nào còn bất đồng. \n\n#### Giải thích các phương án sai \n\n- **Move the judge to the largest available model tier and rerun the calibration study.** — Thử model tier lớn nhất cho biết judge đó chấm thế nào trên holistic completeness scale hiện tại. Hai annotators vẫn cần thống nhất ý nghĩa của các mức điểm thì lần đo mới có cơ sở tham chiếu đáng tin cậy.\n- **Average the two annotators' scores and calibrate the judge against the averaged labels.** — Lấy điểm trung bình cho judge một giá trị tham chiếu. Những bất đồng khác nhau về các trường bắt buộc có thể dẫn đến cùng một điểm trung bình, nên giá trị đó che mất phần bất đồng cần xử lý.\n- **Replace both annotators with a single senior expert whose labels become the gold standard.** — Một senior expert tạo bộ nhãn dựa trên cách hiểu của người đó. Khi chỉ có một người chấm, nhóm mất phép đo xem người khác có áp dụng rubric theo cùng cách hay không. \n\n#### Từ khóa\n\n- **Cohen’s kappa** — Đo mức đồng thuận giữa hai người chấm sau khi tính đến phần có thể trùng nhau do ngẫu nhiên.\n- **criterion-level checks** — Các mục chấm riêng, mỗi mục nêu rõ bằng chứng nào đủ để đạt một yêu cầu. \n\n#### Khuyến nghị \n\nCho hai annotators chấm độc lập một mẫu mới theo rubric đã sửa. Đo lại mức đồng thuận theo từng criterion-level check, rồi đối chiếu judge với kết quả chấm của họ trước khi dùng judge làm release gate. Nếu họ vẫn bất đồng ở mục nào, làm rõ mục đó và đo lại. \n\n#### Tài liệu tham khảo \n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)\n- [Building strong safety evaluations](https://www.anthropic.com/research/building-strong-safety-evaluations)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Building strong safety evaluations",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 6
 },
 {
  "no": 87,
  "id": 10748,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend.\n\nWhen a large contract packet arrives, the ingestion service fans out one extraction request for each document at unbounded concurrency. The first seconds of each burst succeed, then rate limit errors climb until the burst drains. Averaged across the day, utilization sits at 40 percent of every organization limit.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Request a tier increase sized to the peak concurrency of the largest packet."
   },
   {
    "key": "B",
    "text": "Retry failed documents with jittered exponential backoff until each burst clears."
   },
   {
    "key": "C",
    "text": "Shorten each document prompt and lower the token draw of a burst."
   },
   {
    "key": "D",
    "text": "Add a bounded queue that releases requests at the sustained refill rate of the limits."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Dùng bounded queue để gửi yêu cầu theo sustained refill rate của rate limits đang áp dụng. Claude API bổ sung dung lượng liên tục và có thể áp dụng rate limits trong khoảng thời gian ngắn. Trong tình huống này, mức sử dụng trung bình ngày bằng 40% ở mỗi giới hạn của tổ chức vẫn có thể đi kèm các đợt gửi vượt tốc độ cho phép. \n\n#### Giải thích các phương án sai \n\n- **Retry failed documents with jittered exponential backoff until each burst clears.** — Jittered exponential backoff giãn các lần gửi lại sau lỗi. Đợt gửi ban đầu vẫn có thể dồn quá nhiều yêu cầu trong một khoảng thời gian ngắn.\n- **Shorten each document prompt and lower the token draw of a burst.** — Rút ngắn document prompt có thể giảm lượng input tokens bị tính vào rate limit của mỗi yêu cầu. Cách này vẫn gửi cùng số yêu cầu cùng lúc nên có thể tiếp tục chạm giới hạn về số yêu cầu.\n- **Request a tier increase sized to the peak concurrency of the largest packet.** — Tier increase có thể cấp thêm dung lượng, nhưng peak concurrency chỉ đếm yêu cầu đang chạy đồng thời. Để biết có cần nâng giới hạn hay không, phải đo tốc độ gửi yêu cầu và dùng token sau khi đã điều tiết tải. \n\n#### Từ khóa\n\n- **bounded queue** — Hàng đợi có sức chứa hữu hạn giúp giữ yêu cầu đến khi tốc độ gửi cho phép xử lý tiếp.\n- **token bucket** — Cách theo dõi lượng dung lượng gửi còn lại. Claude API bổ sung dung lượng này liên tục đến mức tối đa. \n\n#### Khuyến nghị \n\nGiới hạn tốc độ gửi theo cả số yêu cầu lẫn mức sử dụng token. Khi Claude API trả về retry-after, chờ đủ thời gian được chỉ định rồi đưa yêu cầu gửi lại qua cùng bounded queue. \n\n#### Tài liệu tham khảo \n\n- [Rate limits](https://platform.claude.com/docs/en/api/rate-limits#rate-limits)\n- [Rate limits](https://platform.claude.com/docs/en/api/rate-limits#response-headers)\n- [Rate limits](https://platform.claude.com/docs/en/api/rate-limits#requesting-higher-limits)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Rate limits",
    "url": "https://platform.claude.com/docs/en/api/rate-limits#rate-limits"
   },
   {
    "title": "Rate limits",
    "url": "https://platform.claude.com/docs/en/api/rate-limits#response-headers"
   },
   {
    "title": "Rate limits",
    "url": "https://platform.claude.com/docs/en/api/rate-limits#requesting-higher-limits"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 2
 },
 {
  "no": 88,
  "id": 10751,
  "type": "single",
  "select": 1,
  "question": "You are a senior software engineer at Stonegate Development Partners. The firm processes construction contracts, permits, and inspection reports through an extraction service that feeds project dashboards. Throughput is bursty, accuracy is contractual, and the team runs online sampling and judge-based review to hold quality while controlling spend.\n\nYour team writes a new judge prompt that scores extraction accuracy on sampled production documents. A colleague inspects 10 verdicts, calls them reasonable, and proposes wiring the judge into the release gate.\n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Tighten the passing threshold on the release gate for the first month."
   },
   {
    "key": "B",
    "text": "Measure the judge's agreement with expert labels on a stratified sample before any gating."
   },
   {
    "key": "C",
    "text": "Compare the new judge's scores with the retired judge's scores on the same documents."
   },
   {
    "key": "D",
    "text": "Run the judge twice on each document and accept it when both scores match."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Đo mức độ đồng thuận của judge với expert labels trên stratified sample trước khi dùng judge trong release gate. Xem qua 10 verdicts chỉ cho nhận xét định tính. Áp dụng cùng tiêu chí chấm cho mỗi nhóm tài liệu production và yêu cầu chuyên gia gán nhãn độc lập để đo judge có chấm giống chuyên gia hay không. \n\n#### Giải thích các phương án sai \n\n- **Tighten the passing threshold on the release gate for the first month.** — Siết passing threshold thay đổi điều kiện qua release gate. Nếu judge đánh giá sai giá trị trích xuất, ngưỡng chặt hơn vẫn dựa trên điểm chưa được kiểm định.\n- **Compare the new judge's scores with the retired judge's scores on the same documents.** — So với retired judge trên cùng tài liệu cho biết nơi hai judge đồng ý hoặc bất đồng. Cần expert labels để kiểm tra xem verdicts hiện tại có đúng theo tiêu chí chấm hay không.\n- **Run the judge twice on each document and accept it when both scores match.** — Chạy judge hai lần trên từng tài liệu kiểm tra khả năng lặp lại verdict. Hai lần chạy vẫn có thể cùng đánh giá sai một trường so với expert labels. \n\n#### Từ khóa\n\n- **expert labels** — Nhãn do chuyên gia gán theo tiêu chí chấm mà không xem trước verdicts của judge.\n- **stratified sample** — Mẫu lấy riêng theo từng nhóm tài liệu để kiểm tra mức độ đồng thuận trên các nhóm có ý nghĩa. \n\n#### Khuyến nghị \n\nĐối chiếu mức độ đồng thuận đã hiệu chỉnh theo yếu tố ngẫu nhiên với mức độ đồng thuận giữa các chuyên gia. Nếu các chuyên gia thống nhất mà judge thường chấm khác, chỉnh tiêu chí trong judge prompt và kiểm định lại trước khi bật release gate. \n\n#### Tài liệu tham khảo \n\n- [Building strong safety evaluations](https://www.anthropic.com/research/building-strong-safety-evaluations#run)\n- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles)\n- [Building strong safety evaluations](https://www.anthropic.com/research/building-strong-safety-evaluations#report)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Building strong safety evaluations",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations#run"
   },
   {
    "title": "Define success criteria and build evaluations",
    "url": "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles"
   },
   {
    "title": "Building strong safety evaluations",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations#report"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 5
 },
 {
  "no": 89,
  "id": 10770,
  "type": "single",
  "select": 1,
  "question": "You are a site reliability engineer at HelioGrid Energy. The company operates a field-operations copilot that helps technicians diagnose inverter faults, draft work orders, and summarize sensor readings from solar sites. The service carries uptime and quality SLOs, is instrumented end to end, and your team leads incident response when quality or availability regresses.\n\nA provider incident ends, yet the copilot's error rate stays high for another 40 minutes. The request log shows HTTP 529 overloaded_error responses in waves at fixed intervals. Each wave is larger than the wave before it. Every client instance retries failures on the same deterministic backoff schedule with no retry cap.\n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Queued batch jobs that drain into the interactive endpoint after recovery"
   },
   {
    "key": "B",
    "text": "A connection pool that pins recovered clients to the failed endpoint"
   },
   {
    "key": "C",
    "text": "A provider-side rate limit reduction applied at the end of the incident"
   },
   {
    "key": "D",
    "text": "Synchronized retries that rebuild the overload at each shared backoff interval"
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Synchronized retries là nguyên nhân có khả năng nhất. Khi tất cả client instances dùng cùng deterministic backoff schedule, các yêu cầu lỗi được gửi lại cùng lúc và có thể làm API quá tải trở lại. Vì không có retry cap, yêu cầu đã lỗi có thể tiếp tục dồn cùng yêu cầu mới và tạo các đợt HTTP 529 overloaded_error lớn dần. \n\n#### Giải thích các phương án sai \n\n- **A provider-side rate limit reduction applied at the end of the incident** — Giảm provider-side rate limit có thể khiến yêu cầu chạm hạn mức sớm hơn. Claude API báo rate limit bằng HTTP 429 rate_limit_error, còn log ghi HTTP 529 overloaded_error theo nhịp retry của client.\n- **A connection pool that pins recovered clients to the failed endpoint** — Connection pool gắn với endpoint đã lỗi có thể làm lỗi kéo dài. Dấu hiệu cụ thể hơn trong đề là lỗi quay lại thành đợt và lớn dần theo deterministic backoff schedule của mọi client instances.\n- **Queued batch jobs that drain into the interactive endpoint after recovery** — Queued batch jobs có thể tăng tải trên interactive endpoint khi hệ thống phục hồi. Đề bài cho biết các client gửi lại theo lịch chung, còn log chưa cho thấy batch jobs bắt đầu theo lịch đó. \n\n#### Từ khóa\n\n- **HTTP 529 overloaded_error** — Mã báo Claude API đang quá tải tạm thời.\n- **jitter** — Độ lệch ngẫu nhiên trong thời gian chờ giúp các client gửi lại yêu cầu ở những thời điểm khác nhau. \n\n#### Khuyến nghị \n\nKhi các đợt HTTP 529 overloaded_error trùng nhịp retry, kiểm tra cả retry ở ứng dụng lẫn SDK. Dùng exponential backoff có jitter và đặt retry cap cho mỗi yêu cầu để phân tán và giới hạn số lần gửi lại. \n\n#### Tài liệu tham khảo \n\n- [Claude API errors](https://platform.claude.com/docs/en/api/errors#http-errors)\n- [Claude API errors](https://platform.claude.com/docs/en/api/errors#http-errors)\n- [Subscribe to webhooks](https://platform.claude.com/docs/en/managed-agents/webhooks#delivery-behavior)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Claude API errors",
    "url": "https://platform.claude.com/docs/en/api/errors#http-errors"
   },
   {
    "title": "Claude API errors",
    "url": "https://platform.claude.com/docs/en/api/errors#http-errors"
   },
   {
    "title": "Subscribe to webhooks",
    "url": "https://platform.claude.com/docs/en/managed-agents/webhooks#delivery-behavior"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 24
 },
 {
  "no": 90,
  "id": 12594,
  "type": "single",
  "select": 1,
  "question": "You are a site reliability engineer at HelioGrid Energy. The company operates a field-operations copilot that helps technicians diagnose inverter faults, draft work orders, and summarize sensor readings from solar sites. The service carries uptime and quality SLOs, is instrumented end to end, and your team leads incident response when quality or availability regresses.\n\nA routine deployment for the copilot triggers a cost alert. Every request now reports cache_read_input_tokens as zero and cache_creation_input_tokens close to the full prompt length, while traffic volume and request intervals stayed constant. The deployment changed only the system prompt template.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The cache lifetime expired between requests, and the steady traffic will restore reads on its own."
   },
   {
    "key": "B",
    "text": "The usage object stopped reporting the cache fields correctly, and the billing data needs reconciliation."
   },
   {
    "key": "C",
    "text": "The provider evicted cache entries during the deployment window, and reads will recover without intervention."
   },
   {
    "key": "D",
    "text": "The template change altered the cached prefix, and each request now writes a new entry instead of reading one."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **The template change altered the cached prefix, and each request now writes a new entry instead of reading one.** `cache_read_input_tokens` bằng 0 và `cache_creation_input_tokens` gần bằng độ dài prompt cho thấy mỗi yêu cầu đang ghi lại gần như toàn bộ prompt. Vì lưu lượng và khoảng cách giữa các yêu cầu giữ nguyên, hãy kiểm tra xem system prompt template mới có đưa dữ liệu thay đổi theo từng yêu cầu vào trước hoặc tại cache breakpoint hay không.\n\n#### Giải thích các phương án sai\n\n- **The usage object stopped reporting the cache fields correctly, and the billing data needs reconciliation.** Đối chiếu hóa đơn có thể hữu ích nếu số liệu mâu thuẫn. Ở đây, hai trường trong usage object cho thấy cache writes lặp lại, phù hợp với việc chi phí tăng vì ghi cache đắt hơn đọc cache.\n- **The provider evicted cache entries during the deployment window, and reads will recover without intervention.** Nếu cache entries bị xóa một lần, yêu cầu kế tiếp sẽ phải ghi lại. Sau đó, các yêu cầu có cùng prefix có thể đọc bản mới trong thời gian cache còn hiệu lực. Việc mọi yêu cầu đều ghi mới gợi ý vấn đề vẫn tiếp diễn.\n- **The cache lifetime expired between requests, and the steady traffic will restore reads on its own.** Cache lifetime có thể hết nếu hai yêu cầu khớp cách nhau quá lâu. Trong tình huống này, khoảng cách giữa các yêu cầu không đổi và hiện tượng chỉ bắt đầu sau khi đổi template, nên cần kiểm tra cached prefix trước khi chờ cache tự phục hồi.\n\n#### Từ khóa\n\n- **Cached prefix** là phần đầu của yêu cầu đến hết cache breakpoint. Yêu cầu sau có thể dùng lại phần này nếu nội dung khớp và cache entry còn hiệu lực.\n- `cache_read_input_tokens` đếm token đọc từ cache. `cache_creation_input_tokens` đếm token được ghi vào cache.\n\n#### Khuyến nghị\n\nSo sánh nội dung đến hết cache breakpoint của hai yêu cầu liên tiếp. Đưa dữ liệu thay đổi ra sau điểm đó, rồi xác nhận yêu cầu kế tiếp đọc lại phần dùng chung trong thời gian cache còn hiệu lực.\n\n#### Tài liệu tham khảo\n\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 85
 },
 {
  "no": 91,
  "id": 12595,
  "type": "single",
  "select": 1,
  "question": "You are a site reliability engineer at HelioGrid Energy. The company operates a field-operations copilot that helps technicians diagnose inverter faults, draft work orders, and summarize sensor readings from solar sites. The service carries uptime and quality SLOs, is instrumented end to end, and your team leads incident response when quality or availability regresses.\n\nA serving optimization on the summarization route intermittently corrupts output text, and the corruption never reproduces on the staging replica. Engineers observe that the fault depends on production batch composition. You need to stop the corruption and keep a path to reproduce the fault.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Tear down the faulty pool, redeploy the previous configuration, and schedule reproduction on staging."
   },
   {
    "key": "B",
    "text": "Shift live traffic to the previous configuration and mirror sampled requests to the faulty pool."
   },
   {
    "key": "C",
    "text": "Restart the faulty pool with the optimization enabled and watch whether the corruption clears."
   },
   {
    "key": "D",
    "text": "Keep live traffic on the faulty pool and attach debug logging until the fault reproduces."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Shift live traffic to the previous configuration and mirror sampled requests to the faulty pool.** Chuyển live traffic về cấu hình trước đó để người dùng nhận bản tóm tắt từ nhóm máy ổn định. Đồng thời, gửi bản sao của một phần yêu cầu đến faulty pool và chỉ dùng đầu ra của nhóm này để điều tra. Cách đó giữ được môi trường xảy ra lỗi và cho phép tái hiện lỗi nếu mẫu giữ được production batch composition liên quan.\n\n#### Giải thích các phương án sai\n\n- **Tear down the faulty pool, redeploy the previous configuration, and schedule reproduction on staging.** Triển khai lại cấu hình trước đó giúp khôi phục dịch vụ. Tuy nhiên, việc dỡ faulty pool làm mất môi trường đã biểu hiện lỗi, trong khi staging replica chưa tái hiện được lỗi.\n- **Keep live traffic on the faulty pool and attach debug logging until the fault reproduces.** Debug logging có thể thu thêm dữ liệu khi lỗi xuất hiện. Người dùng vẫn có thể nhận bản tóm tắt bị lỗi trong lúc nhóm chờ tái hiện.\n- **Restart the faulty pool with the optimization enabled and watch whether the corruption clears.** Khởi động lại có thể làm thay đổi trạng thái tạm thời. Serving optimization vẫn được bật, nên lỗi có thể quay lại khi gặp production batch composition kích hoạt lỗi.\n\n#### Từ khóa\n\n- **Traffic mirroring** gửi bản sao yêu cầu đến một nhóm máy khác để quan sát. Phản hồi gửi cho người dùng đến từ nhóm máy chính.\n- **Production batch composition** là tập hợp các yêu cầu được xử lý cùng nhau trong một batch. Nếu lỗi phụ thuộc vào tập hợp đó, thử từng yêu cầu riêng lẻ có thể bỏ sót lỗi.\n\n#### Khuyến nghị\n\nSau khi chuyển live traffic, ưu tiên sao chép các nhóm yêu cầu có khả năng tái tạo kích thước và thành phần batch liên quan. Ghi nhận batch và đầu ra lỗi ở faulty pool để tìm điều kiện tái hiện.\n\n#### Tài liệu tham khảo\n\n- [A postmortem of three recent issues](https://www.anthropic.com/research/a-postmortem-of-three-recent-issues)\n- [Mirroring](https://istio.io/latest/docs/tasks/traffic-management/mirroring/)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "A postmortem of three recent issues",
    "url": "https://www.anthropic.com/research/a-postmortem-of-three-recent-issues"
   },
   {
    "title": "Mirroring",
    "url": "https://istio.io/latest/docs/tasks/traffic-management/mirroring/"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 86
 },
 {
  "no": 92,
  "id": 10771,
  "type": "single",
  "select": 1,
  "question": "You are a site reliability engineer at HelioGrid Energy. The company operates a field-operations copilot that helps technicians diagnose inverter faults, draft work orders, and summarize sensor readings from solar sites. The service carries uptime and quality SLOs, is instrumented end to end, and your team leads incident response when quality or availability regresses.\n\nHelioGrid Energy scores five percent of copilot responses with a judge model. After a model update, the daily mean score drifted from 0.91 to 0.84 over three weeks without crossing the static alert threshold of 0.80. Technicians escalated the quality drop before any alert fired. Incident review calls for alerting that catches sustained post-update drift without firing on isolated low scores.\n\nWhich alert design should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A raised static threshold that fires when the daily mean score falls below 0.85"
   },
   {
    "key": "B",
    "text": "A golden-set evaluation run once at rollout, with an alert on a pass rate below target"
   },
   {
    "key": "C",
    "text": "A rolling seven-day score mean compared against a frozen pre-update baseline, alerting on a sustained gap"
   },
   {
    "key": "D",
    "text": "An alert that fires each time one sampled response scores below 0.80"
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- So sánh rolling seven-day score mean với frozen pre-update baseline và chỉ cảnh báo khi khoảng cách kéo dài. Gộp điểm trong bảy ngày giúp giảm ảnh hưởng của một điểm thấp riêng lẻ. Giữ mốc trước cập nhật giúp phát hiện mức giảm từ 0.91 xuống 0.84 dù daily mean score chưa xuống dưới 0.80. \n\n#### Giải thích các phương án sai \n\n- **An alert that fires each time one sampled response scores below 0.80** — Cảnh báo theo mỗi sampled response có điểm dưới 0.80 sẽ bắt được câu trả lời điểm thấp, nhưng cũng báo ngay cả khi mức chất lượng chung không giảm kéo dài.\n- **A raised static threshold that fires when the daily mean score falls below 0.85** — Ngưỡng tĩnh 0.85 có thể bắt được daily mean score 0.84. Quy tắc này cũng có thể báo vì chỉ một ngày thấp hoặc bỏ qua đợt giảm kéo dài nếu điểm từng ngày vẫn trên 0.85.\n- **A golden-set evaluation run once at rollout, with an alert on a pass rate below target** — Golden-set evaluation chạy một lần lúc rollout cho biết chất lượng trên bộ mẫu tại thời điểm đó. Sau rollout, cách này không tiếp tục đo các câu trả lời thực tế để thấy điểm giảm qua nhiều tuần. \n\n#### Từ khóa\n\n- **rolling seven-day score mean** — Điểm trung bình của bảy ngày gần nhất, được tính lại mỗi ngày để theo dõi xu hướng.\n- **frozen pre-update baseline** — Mốc điểm thu trước cập nhật và được giữ cố định, nên điểm giảm sau cập nhật không kéo mốc đó xuống theo. \n\n#### Khuyến nghị \n\nLưu frozen pre-update baseline từ mẫu traffic tương đương trước khi đổi model. Chọn độ chênh và thời gian duy trì dựa trên dao động bình thường của điểm, rồi đánh giá rolling seven-day score mean theo hai điều kiện đó. \n\n#### Tài liệu tham khảo \n\n- [Evals in production: CI, batch, and drift](https://academy.claude.com/courses/introduction-to-evals/evals-in-production)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Evals in production: CI, batch, and drift",
    "url": "https://academy.claude.com/courses/introduction-to-evals/evals-in-production"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 25
 },
 {
  "no": 93,
  "id": 12596,
  "type": "single",
  "select": 1,
  "question": "You are a site reliability engineer at HelioGrid Energy. The company operates a field-operations copilot that helps technicians diagnose inverter faults, draft work orders, and summarize sensor readings from solar sites. The service carries uptime and quality SLOs, is instrumented end to end, and your team leads incident response when quality or availability regresses.\n\nThe copilot drafts work orders through the `create_work_order` tool on the team's MCP server. At 09:00 the server team shipped version 3.0, which renamed the `site_id` parameter to `site_code` and changed `priority` from free text to a fixed list of values. Within an hour, about 210 open technician sessions failed their tool calls, while sessions started after 09:00 worked normally. The server team plans two more schema changes next quarter.\n\nWhich approach should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Ship each breaking change as a new tool name and keep the old tool until logs show no calls."
   },
   {
    "key": "B",
    "text": "Raise the server's MCP protocol version so that older clients get a version error and reconnect."
   },
   {
    "key": "C",
    "text": "Clear the recorded tool listing in open sessions so that every request fetches the current schema."
   },
   {
    "key": "D",
    "text": "Add a version field to each tool definition so that clients can request the schema they expect."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Ship each breaking change as a new tool name and keep the old tool until logs show no calls.** Giữ `create_work_order` chấp nhận `site_id` và `priority` dạng văn bản tự do. Công bố `create_work_order_v3` với `site_code` và danh sách giá trị `priority` cố định. Nhờ vậy, các phiên đang mở vẫn gọi được tool theo định nghĩa đã biết, còn các phiên đã chuyển đổi có thể gọi tên mới.\n\n#### Giải thích các phương án sai\n\n- **Clear the recorded tool listing in open sessions so that every request fetches the current schema.** Tải lại tool listing có thể giúp phiên đang mở thấy schema mới. Gọi `tools/list` ở mỗi yêu cầu làm tăng số lượt gọi và vẫn không bảo đảm các tool call đã được chuẩn bị theo schema cũ sẽ hoạt động.\n- **Raise the server's MCP protocol version so that older clients get a version error and reconnect.** MCP protocol version xác định cách client và server giao tiếp. Buộc kết nối lại có thể làm gián đoạn phiên và không giữ được khả năng gọi tool bằng các tham số cũ.\n- **Add a version field to each tool definition so that clients can request the schema they expect.** Trường tùy chỉnh có thể mô tả phiên bản, nhưng `tools/call` chuẩn chọn tool theo `name` và không có trường riêng để chọn phiên bản schema. Cách này cần thêm cơ chế tương thích ở cả client và server.\n\n#### Từ khóa\n\n- **Input schema** quy định tool chấp nhận tham số nào và giá trị nào. Đổi tên tham số hoặc thu hẹp tập giá trị có thể làm các lời gọi từng hợp lệ bị từ chối.\n- **Tool name** là định danh client gửi trong `tools/call`. Hai tên riêng cho phép server phục vụ song song hai định nghĩa đầu vào.\n\n#### Khuyến nghị\n\nVới hai schema change sắp tới, kiểm thử cả phiên đã mở từ trước và phiên mới. Theo dõi số lượt gọi theo tool name và chỉ gỡ tool cũ sau khi đã chuyển đổi các client và log không còn ghi nhận lời gọi trong khoảng thời gian đủ bao phủ vòng đời của phiên.\n\n#### Tài liệu tham khảo\n\n- [Tools — Model Context Protocol](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)\n- [Lifecycle — Version Negotiation](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle#version-negotiation)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Tools — Model Context Protocol",
    "url": "https://modelcontextprotocol.io/specification/2025-11-25/server/tools"
   },
   {
    "title": "Lifecycle — Version Negotiation",
    "url": "https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle#version-negotiation"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 87
 },
 {
  "no": 94,
  "id": 12597,
  "type": "single",
  "select": 1,
  "question": "You are a site reliability engineer at HelioGrid Energy. The company operates a field-operations copilot that helps technicians diagnose inverter faults, draft work orders, and summarize sensor readings from solar sites. The service carries uptime and quality SLOs, is instrumented end to end, and your team leads incident response when quality or availability regresses.\n\nTo cut trace storage costs, the copilot application keeps 5 percent of requests, deciding when each trace starts. Last month, metrics counted about 300 failed diagnostic sessions, but the incident review found usable traces for only 14 of them. Most of those 14 also lack the turns that came before the failing request. The team must keep trace storage close to its current level.\n\nWhich sampling approach should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Keep head sampling at 5 percent but hash the conversation ID so every turn shares one decision."
   },
   {
    "key": "B",
    "text": "Raise the head sampling rate to 25 percent for every request that calls the diagnosis tools."
   },
   {
    "key": "C",
    "text": "Tail-sample whole conversations at the collector, keeping all errored ones and a small share of the rest."
   },
   {
    "key": "D",
    "text": "Clear the sampled flag on routine requests and rely on the Claude API to keep its error spans."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Tail-sample whole conversations at the collector, keeping all errored ones and a small share of the rest.** Gửi dữ liệu trace của các lượt về collector và tạm giữ theo phiên cho đến khi biết kết quả. Nếu phiên có lỗi, lưu cả các lượt trước lỗi để điều tra. Với phiên thành công, chỉ lưu một tỷ lệ nhỏ để kiểm soát dung lượng.\n\n#### Giải thích các phương án sai\n\n- **Raise the head sampling rate to 25 percent for every request that calls the diagnosis tools.** Tăng head sampling giúp thu thêm trace, nhưng quyết định vẫn được đưa ra theo từng yêu cầu trước khi biết phiên có lỗi hay không. Các lượt trước lỗi vẫn có thể bị bỏ và dung lượng lưu có thể tăng.\n- **Keep head sampling at 5 percent but hash the conversation ID so every turn shares one decision.** Dùng cùng một quyết định cho mọi lượt giúp giữ đầy đủ các phiên đã chọn. Tuy nhiên, quyết định vẫn được đưa ra trước khi biết kết quả, nên chỉ khoảng 5% phiên lỗi được giữ nếu việc chọn mẫu độc lập với lỗi.\n- **Clear the sampled flag on routine requests and rely on the Claude API to keep its error spans.** Xóa sampled flag có thể khiến các span của ứng dụng không được xuất. Ngay cả khi Claude API ghi nhận lỗi của một yêu cầu, dữ liệu đó cũng không khôi phục được các lượt trước đã bị ứng dụng bỏ qua.\n\n#### Từ khóa\n\n- **Head sampling** quyết định giữ hay bỏ trace khi trace bắt đầu, trước khi biết kết quả.\n- **Tail sampling** đợi đến khi có đủ dữ liệu để quyết định. Collector có thể ưu tiên lưu trace chứa lỗi và chỉ lấy mẫu một phần trace thành công.\n\n#### Khuyến nghị\n\nDùng chung trace ID cho các lượt trong một phiên, hoặc dùng collector có thể gom các trace theo conversation ID. Giữ dữ liệu tạm đủ lâu để thấy kết quả phiên, rồi điều chỉnh tỷ lệ lưu phiên thành công dựa trên dung lượng thực tế và theo dõi bộ nhớ của collector.\n\n#### Tài liệu tham khảo\n\n- [Sampling](https://opentelemetry.io/docs/concepts/sampling/)\n- [Tail Sampling Processor](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/processor/tailsamplingprocessor)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Sampling",
    "url": "https://opentelemetry.io/docs/concepts/sampling/"
   },
   {
    "title": "Tail Sampling Processor",
    "url": "https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/processor/tailsamplingprocessor"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 88
 },
 {
  "no": 95,
  "id": 10803,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer.\n\nA merge queue backlog at Nexora Systems grew for five straight weeks, and a director proposes doubling the agent fleet so fixes land faster. Review capacity, human and AI combined, already runs at its limit.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Merge changes below an agreed risk score without review to clear the queue"
   },
   {
    "key": "B",
    "text": "Expand calibrated review capacity first and hold the generation fleet at its current size"
   },
   {
    "key": "C",
    "text": "Batch the queued pull requests into weekly release batches for bulk human review"
   },
   {
    "key": "D",
    "text": "Approve the expansion and assign the new agents to backlog items"
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Tăng năng lực review đã được hiệu chỉnh trước khi tăng số agent tạo thay đổi. Theo đề, cả người duyệt lẫn AI reviewer đều đã chạy hết công suất; tạo thêm pull requests chỉ làm hàng chờ dài hơn. Dùng mẫu thay đổi có đánh giá của chuyên gia để kiểm tra tiêu chí chung trước khi giao thêm việc cho AI reviewer. \n\n#### Giải thích các phương án sai \n\n- **Approve the expansion and assign the new agents to backlog items** — Giao backlog items cho agent mới có thể tạo bản sửa nhanh hơn. Những bản sửa đó vẫn phải qua khâu review đã hết công suất.\n- **Batch the queued pull requests into weekly release batches for bulk human review** — Gom pull requests theo weekly release batches giúp reviewer xem chúng cùng đợt. Đề bài chưa có bằng chứng rằng chuyển lịch review theo tuần giúp đội duyệt được nhiều thay đổi hơn.\n- **Merge changes below an agreed risk score without review to clear the queue** — Dùng risk score để tự động merge có thể rút ngắn review queue. Hiện chưa có bằng chứng ngưỡng đã chọn nhận ra đáng tin cậy những thay đổi có thể bỏ qua review mà vẫn an toàn. \n\n#### Từ khóa\n\n- **calibrated review capacity** — Khả năng xử lý thay đổi đang chờ duyệt, với tiêu chí chung để kiểm tra kết quả AI review có phù hợp với đánh giá của chuyên gia hay không.\n- **generation fleet** — Nhóm agent tạo bản sửa và gửi chúng vào hàng đợi để được duyệt. \n\n#### Khuyến nghị \n\nKhi review đã hết công suất, tăng số thay đổi mà đội có thể duyệt trước. Kiểm tra AI review trên mẫu có chuyên gia chấm và theo dõi xem merge queue backlog có giảm trước khi thêm agent tạo bản sửa hay không. \n\n#### Tài liệu tham khảo \n\n- [How employment is changing at Anthropic](https://www.anthropic.com/research/employment-at-anthropic)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "How employment is changing at Anthropic",
    "url": "https://www.anthropic.com/research/employment-at-anthropic"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 56
 },
 {
  "no": 96,
  "id": 10802,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer.\n\nAcross three migration runs the team raised the fleet from four agents to eight and then to 16. Telemetry shows that merged changes stayed nearly flat, that review queue depth doubled on each run, and that the revert rate rose from two percent to nine percent. Another migration starts next week.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Keep 16 agents and assign a second reviewer to every pull request."
   },
   {
    "key": "B",
    "text": "Pause migrations until the review queue empties, then resume at the same fleet size."
   },
   {
    "key": "C",
    "text": "Reduce the agent count and enlarge each agent's task along module boundaries."
   },
   {
    "key": "D",
    "text": "Raise the fleet to 32 agents for the next migration."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Giảm số agent chạy đồng thời và chia migration theo module boundaries. Số thay đổi được merge gần như đứng yên trong khi hàng chờ duyệt tăng gấp đôi sau mỗi lần mở rộng và revert rate tăng từ 2% lên 9%. Đây là dấu hiệu trong chính lần triển khai này: tăng thêm người viết sẽ chưa giải quyết được bước duyệt đang quá tải. \n\n#### Giải thích các phương án sai \n\n- **Pause migrations until the review queue empties, then resume at the same fleet size.** — Tạm dừng migrations cho reviewer thời gian xử lý review queue hiện tại. Khi chạy lại với cùng fleet size, lượng việc dồn vào khâu review sẽ tăng trở lại.\n- **Keep 16 agents and assign a second reviewer to every pull request.** — Giữ 16 agent và thêm reviewer thứ hai cho mọi pull request có thể phát hiện thêm lỗi. Nếu không bổ sung nhân lực riêng, mỗi pull request sẽ lấy thêm thời gian của đội review đang quá tải.\n- **Raise the fleet to 32 agents for the next migration.** — Tăng lên 32 agent giúp nhiều tác vụ chạy song song hơn. Sau các lần tăng trước, review queue dài thêm còn số thay đổi được merge gần như đứng yên. \n\n#### Từ khóa\n\n- **review queue** — Danh sách các thay đổi đã được gửi và đang chờ reviewer xem xét.\n- **module boundaries** — Ranh giới giữa các phần của codebase, dùng để chia việc sao cho các agent ít phải sửa cùng một chỗ. \n\n#### Khuyến nghị \n\nVới migration kế tiếp, bắt đầu với ít agent hơn và giao phần việc theo module boundaries. Theo dõi số thay đổi được merge, review queue depth và revert rate trước khi quyết định có tăng fleet hay không. \n\n#### Tài liệu tham khảo \n\n- [Claude Code Best Practices](https://www.anthropic.com/research/claude-code-best-practices)\n- [How employment is changing at Anthropic](https://www.anthropic.com/research/employment-at-anthropic)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Claude Code Best Practices",
    "url": "https://www.anthropic.com/research/claude-code-best-practices"
   },
   {
    "title": "How employment is changing at Anthropic",
    "url": "https://www.anthropic.com/research/employment-at-anthropic"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 55
 },
 {
  "no": 97,
  "id": 13315,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer. \n\nBlind adjudication of six weeks of shadow findings at Nexora Systems shows 0.94 precision on 212 injection findings. The error-handling class scores 0.88 precision on 187 findings. Your team set the gating threshold at 0.90 precision on blind adjudication. \n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Both classes need another six weeks of shadow data before either class gates merges."
   },
   {
    "key": "B",
    "text": "The injection class can begin blocking merges while the error-handling class stays advisory."
   },
   {
    "key": "C",
    "text": "Neither class can gate until the error-handling class matches the injection class precision."
   },
   {
    "key": "D",
    "text": "The error-handling class can gate alongside the injection class once developers receive an override path."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **The injection class can begin blocking merges while the error-handling class stays advisory.**\n- Sau sáu tuần chạy shadow, đánh giá mù cho kết quả precision 0,94 trên 212 phát hiện injection và 0,88 trên 187 phát hiện error-handling. Với ngưỡng 0,90 đã đặt trước, lớp injection đủ điều kiện chặn merge, còn lớp error-handling tiếp tục đưa ra cảnh báo.\n\n#### Giải thích các phương án sai\n\n- **Both classes need another six weeks of shadow data before either class gates merges.** — Đề bài đặt điều kiện theo precision từ đánh giá mù. Lớp injection đã đạt ngưỡng, nên kết quả của lớp error-handling không buộc cả hai phải chờ thêm sáu tuần.\n- **The error-handling class can gate alongside the injection class once developers receive an override path.** — Cơ chế ghi đè giúp xử lý trường hợp chặn nhầm, nhưng precision của lớp error-handling vẫn là 0,88, thấp hơn ngưỡng 0,90.\n- **Neither class can gate until the error-handling class matches the injection class precision.** — Hai lớp được đánh giá độc lập theo ngưỡng 0,90. Lớp error-handling chỉ cần đạt ngưỡng đã đặt, không cần đạt cùng mức 0,94 của lớp injection.\n\n#### Khái niệm chính\n\n**Precision** là tỷ lệ phát hiện đúng trong số các trường hợp bị gắn cờ. **Blind adjudication** dùng nhãn tham chiếu do người đánh giá xác định mà không thấy phán quyết của hệ thống. Khi áp dụng ngưỡng theo từng lớp, chỉ lớp đạt tiêu chí mới đủ điều kiện chặn merge.\n\n#### Khuyến nghị\n\nBật chặn merge cho lớp injection và tiếp tục hiển thị cảnh báo cho lớp error-handling. Xem lại các trường hợp error-handling bị gắn cờ nhầm, rồi đánh giá mù trên mẫu mới trước khi xét chuyển lớp này sang chế độ chặn.\n\n#### Tài liệu tham khảo\n\n- [Google — Accuracy, recall, precision, and related metrics](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)\n- [Anthropic — Building strong safety evaluations](https://www.anthropic.com/research/building-strong-safety-evaluations)\n- [GitHub — Require status checks before merging](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#require-status-checks-before-merging)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**error-handling class, classes need another[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Google — Accuracy, recall, precision, and related metrics",
    "url": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall"
   },
   {
    "title": "Anthropic — Building strong safety evaluations",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations"
   },
   {
    "title": "GitHub — Require status checks before merging",
    "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#require-status-checks-before-merging"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 128
 },
 {
  "no": 98,
  "id": 10801,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer.\n\nFinance compared the fleet cost dashboard against the monthly invoice and found the dashboard reports less than half of actual spend. The dashboard reads OpenTelemetry metrics that each agent session exports. Engineers enable telemetry by setting an environment variable in personal shell profiles. Scheduled agents launch from a runner that loads no shell profile, and three engineers who joined this quarter never set the variable.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Remind engineers to set the variable in their shell profiles and track completion in a checklist."
   },
   {
    "key": "B",
    "text": "Scale the dashboard figures to match the invoice at the end of each month."
   },
   {
    "key": "C",
    "text": "Set the telemetry variables in the managed settings environment block that deploys to every machine."
   },
   {
    "key": "D",
    "text": "Rebuild the dashboard from the scheduler job logs instead of the exported metrics."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Đặt cấu hình OpenTelemetry trong managed settings cho cả máy chạy tương tác và scheduled runner. Scheduled agents trong đề không nạp shell profile cá nhân; vì thế dashboard thiếu dữ liệu từ nhóm này. Cấu hình chung giúp các phiên nhận cùng thiết lập exporter, sau đó có thể kiểm tra tín hiệu từ một phiên chạy theo lịch. \n\n#### Giải thích các phương án sai \n\n- **Scale the dashboard figures to match the invoice at the end of each month.** — Điều chỉnh số liệu trên dashboard theo hóa đơn cuối tháng có thể làm tổng tiền khớp. Cách này không khôi phục metrics còn thiếu của từng agent session.\n- **Remind engineers to set the variable in their shell profiles and track completion in a checklist.** — Nhắc kỹ sư cập nhật shell profiles có thể giúp ghi nhận thêm các phiên tương tác. Scheduled runner không tải các shell profiles đó.\n- **Rebuild the dashboard from the scheduler job logs instead of the exported metrics.** — Scheduler job logs có thể cho biết job nào đã chạy theo lịch. Tình huống chưa cho thấy log chứa đủ cost metrics cho từng agent session hoặc ghi nhận cả các phiên tương tác. \n\n#### Từ khóa\n\n- **managed settings environment block** — Phần cấu hình tập trung đặt biến môi trường cho Claude Code session mà không phụ thuộc vào shell profile cá nhân.\n- **OpenTelemetry metrics** — Số đo do Claude Code session gửi đi để hệ thống theo dõi, chẳng hạn số liệu dashboard dùng để tổng hợp chi phí. \n\n#### Khuyến nghị \n\nSau khi triển khai managed settings, hãy chạy thử một phiên tương tác và một phiên qua scheduled runner không tải shell profile. Kiểm tra metrics từ cả hai phiên đã tới hệ thống thu thập. \n\n#### Tài liệu tham khảo \n\n- [Monitoring — Claude Code Docs](https://code.claude.com/docs/en/monitoring-usage)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Monitoring — Claude Code Docs",
    "url": "https://code.claude.com/docs/en/monitoring-usage"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 54
 },
 {
  "no": 99,
  "id": 10799,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer.\n\nNexora Systems adds an AI reviewer for injection flaws to the fleet review pipeline. A platform engineer proposes enabling it immediately as a required merge check and argues that generation volume leaves no time for a trial period. You own the decision on how the reviewer enters the pipeline.\n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Enable the reviewer as a required merge check and remove finding classes that draw complaints"
   },
   {
    "key": "B",
    "text": "Have a second AI reviewer adjudicate the first reviewer findings and gate once the two models agree"
   },
   {
    "key": "C",
    "text": "Run the reviewer silently over pull requests that already merged and score its findings against blind human adjudication"
   },
   {
    "key": "D",
    "text": "Post the reviewer findings as advisory comments and promote it to a merge check after one week without complaints"
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Chạy AI reviewer ở chế độ quan sát trên các pull requests đã merge, rồi so kết quả với đánh giá độc lập của con người. Người duyệt đưa ra phán đoán trước khi xem kết quả của AI reviewer. Nhờ đó đội có thể đếm cả cảnh báo nhầm lẫn lỗi bị bỏ sót trước khi dùng công cụ để chặn merge. \n\n#### Giải thích các phương án sai \n\n- **Post the reviewer findings as advisory comments and promote it to a merge check after one week without complaints** — Advisory comments giúp người review thấy findings. Một tuần không có khiếu nại vẫn không đo được lỗi bị bỏ sót hay cảnh báo nhầm mà người review không báo lại.\n- **Have a second AI reviewer adjudicate the first reviewer findings and gate once the two models agree** — AI reviewer thứ hai có thể kiểm tra findings của AI reviewer đầu tiên. Hai mô hình vẫn có thể đồng ý dù cùng nhận định sai hoặc cùng bỏ sót lỗi.\n- **Enable the reviewer as a required merge check and remove finding classes that draw complaints** — Bật required merge check ngay cho phép findings chưa được xác thực chặn merge. Bỏ các finding classes bị khiếu nại sau đó vẫn không đo được lỗi bị bỏ sót. \n\n#### Từ khóa\n\n- **blind human adjudication** — Người có chuyên môn tự kiểm tra mẫu và đưa ra kết luận khi chưa nhìn thấy findings của AI reviewer.\n- **required merge check** — Bước kiểm tra bắt buộc mà pull request phải vượt qua trước khi được merge. \n\n#### Khuyến nghị \n\nChấm độc lập một mẫu pull requests đã merge rồi đếm cả cảnh báo nhầm và lỗi bị bỏ sót. Nếu kết quả chưa đạt tiêu chí của đội, hãy điều chỉnh AI reviewer và kiểm tra lại trước khi bật required merge check. \n\n#### Tài liệu tham khảo \n\n- [Building strong safety evaluations — Anthropic](https://www.anthropic.com/research/building-strong-safety-evaluations)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Building strong safety evaluations — Anthropic",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 52
 },
 {
  "no": 100,
  "id": 13314,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer. \n\nNexora Systems security policy forbids fleet agents from running force-pushes and from editing pipeline credential files. The deny rules that enforce the policy live in each repository's shared project settings file. Last week one team deleted the rules from its repository to unblock a migration, and its agents ran force-pushes. The policy must bind every agent, and no team can loosen it. \n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Move the deny rules into the managed settings file that device management deploys to every machine."
   },
   {
    "key": "B",
    "text": "Add the deny rules to each engineer's user settings file and audit the files each week."
   },
   {
    "key": "C",
    "text": "Restore the deny rules in each project settings file and require code review on that file."
   },
   {
    "key": "D",
    "text": "Change the deny rules to ask rules that prompt an engineer before each command runs."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Move the deny rules into the managed settings file that device management deploys to every machine.**\n- Triển khai các quy tắc cấm force-push và chỉnh sửa tệp thông tin xác thực của pipeline qua cấu hình do tổ chức quản lý. Agent vẫn bị ràng buộc bởi các quy tắc này ngay cả khi nhóm xóa chúng khỏi tệp cấu hình của repository.\n\n#### Giải thích các phương án sai\n\n- **Change the deny rules to ask rules that prompt an engineer before each command runs.** — Quy tắc `ask` cho phép kỹ sư phê duyệt hành động mà chính sách cấm. Cách này còn phụ thuộc vào người phản hồi trong khi agent chạy không có người giám sát.\n- **Restore the deny rules in each project settings file and require code review on that file.** — Code review giúp phát hiện thay đổi, nhưng quy tắc vẫn nằm trong tệp mà nhóm có thể sửa qua quy trình của repository.\n- **Add the deny rules to each engineer's user settings file and audit the files each week.** — Cấu hình người dùng có thể bị sửa giữa hai lần kiểm tra và có thể không áp dụng cho tài khoản chạy agent theo lịch.\n\n#### Khái niệm chính\n\n**Managed settings** là phạm vi cấu hình do tổ chức triển khai để thực thi chính sách. Trong Claude Code, quy tắc `deny` khớp với một hành động được xét trước `ask` và `allow`. Vì vậy, cấu hình dự án hoặc người dùng không thể dùng quy tắc `allow` để vô hiệu hóa lệnh cấm tương ứng.\n\n#### Khuyến nghị\n\nDùng hệ thống quản lý thiết bị để triển khai `managed-settings.json` tới mọi máy chạy agent, kể cả runner chạy theo lịch. Xác nhận các phiên chạy tự động đã nạp cấu hình và kiểm thử trong môi trường cô lập rằng cả hai thao tác bị cấm đều bị chặn khi repository không chứa quy tắc riêng.\n\n#### Tài liệu tham khảo\n\n- [Claude Code — Settings files and precedence](https://code.claude.com/docs/en/settings#settings-precedence)\n- [Claude Code — Configure permissions](https://code.claude.com/docs/en/permissions)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**device management deploys, engineer before, project settings file, user settings file[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Claude Code — Settings files and precedence",
    "url": "https://code.claude.com/docs/en/settings#settings-precedence"
   },
   {
    "title": "Claude Code — Configure permissions",
    "url": "https://code.claude.com/docs/en/permissions"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 127
 },
 {
  "no": 101,
  "id": 13316,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer. \n\nThe first blocking class at Nexora Systems goes live next week, and the rollout plan still lacks an override path for false blocks. Developers need a path past a false block, and the path must not erode the gate silently. \n\nWhich override design should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "An exemption list of repositories where the gate reports findings without blocking."
   },
   {
    "key": "B",
    "text": "An administrator bypass that the platform team applies on request in the merge system."
   },
   {
    "key": "C",
    "text": "A recorded override label on the pull request, reviewed monthly by the blocking class owner."
   },
   {
    "key": "D",
    "text": "An override committee that meets to approve each blocked merge before it proceeds."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **A recorded override label on the pull request, reviewed monthly by the blocking class owner.**\n- Ghi nhận ngoại lệ bằng nhãn override trên pull request bị chặn nhầm. Người phụ trách lớp kiểm tra rà soát các ngoại lệ hằng tháng để phát hiện mẫu chặn nhầm lặp lại hoặc việc dùng nhãn sai mục đích.\n\n#### Giải thích các phương án sai\n\n- **An override committee that meets to approve each blocked merge before it proceeds.** — Chờ ủy ban họp cho từng trường hợp tạo thêm nút thắt khi khối lượng pull request đã vượt khả năng rà soát thủ công.\n- **An exemption list of repositories where the gate reports findings without blocking.** — Miễn trừ cả repository khiến mọi phát hiện trong đó chỉ còn là cảnh báo, kể cả phát hiện đúng. Phạm vi miễn trừ rộng hơn trường hợp chặn nhầm cần xử lý.\n- **An administrator bypass that the platform team applies on request in the merge system.** — Cách này phụ thuộc vào đội nền tảng cho từng ngoại lệ. Phương án cũng không quy định việc ghi nhận lý do trên pull request và rà soát định kỳ theo lớp kiểm tra.\n\n#### Khái niệm chính\n\n**Auditable override** là ngoại lệ có thể truy vết. Gắn nhãn vào đúng pull request và ghi kèm lý do giúp người rà soát biết ai áp dụng ngoại lệ, khi nào và cho phát hiện nào. Một override là tín hiệu cần xem xét, chưa phải bằng chứng xác nhận hệ thống đã chặn nhầm.\n\n#### Khuyến nghị\n\nQuy định ai có quyền áp dụng nhãn và yêu cầu ghi lý do ngắn kèm phát hiện liên quan. Mỗi tháng, người phụ trách lớp kiểm tra xem lại các trường hợp override và dùng những ca chặn nhầm đã xác nhận để bổ sung bộ đánh giá.\n\n#### Tài liệu tham khảo\n\n- [GitHub — Labeled events](https://docs.github.com/en/rest/using-the-rest-api/issue-event-types#labeled)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**blocking class, blocked merge before, gate reports findings, platform team applies[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "GitHub — Labeled events",
    "url": "https://docs.github.com/en/rest/using-the-rest-api/issue-event-types#labeled"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 129
 },
 {
  "no": 102,
  "id": 10798,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer.\n\nThe fleet reaches the newest model generation through two provider platforms, with half of the agents on each. Feature configuration differs between the platforms: the reasoning mode, the structured-output surface, and default request limits each carry platform-specific settings. The migration plan runs its canary and quality gates on one platform, then cuts both halves over together. A reviewer flags the plan.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Run the canary and its gates separately on each platform before either half cuts over."
   },
   {
    "key": "B",
    "text": "Add a post-cutover monitoring window on the second platform with automatic rollback."
   },
   {
    "key": "C",
    "text": "Consolidate both halves onto a single platform before the migration starts."
   },
   {
    "key": "D",
    "text": "Cut over the gated platform first and copy its passing configuration to the second platform."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Chạy canary và quality gates riêng cho từng provider platform với cấu hình dự kiến dùng trong production. Tài liệu Claude nêu phạm vi hỗ trợ của structured outputs theo nền tảng. Trong đề, cả reasoning mode và request limits cũng khác nhau; vì vậy kết quả ở nền tảng thứ nhất chưa kiểm tra hành vi của nửa đội agent còn lại. \n\n#### Giải thích các phương án sai \n\n- **Add a post-cutover monitoring window on the second platform with automatic rollback.** — Post-cutover monitoring window có automatic rollback có thể giúp khôi phục nhanh hơn. Tuy vậy, nửa fleet ở nền tảng thứ hai đã chạy với cấu hình chưa được xác thực trước khi việc theo dõi có tín hiệu.\n- **Consolidate both halves onto a single platform before the migration starts.** — Gộp hai nửa fleet vào một provider platform làm thay đổi phạm vi migration. Cấu hình đích vẫn phải được xác thực trên nền tảng được chọn.\n- **Cut over the gated platform first and copy its passing configuration to the second platform.** — Sao chép passing configuration từ nền tảng đã qua quality gates chưa kiểm tra được cách nền tảng thứ hai xử lý các thiết lập và giá trị mặc định riêng. \n\n#### Từ khóa\n\n- **canary** — Lần triển khai thử ở quy mô nhỏ, so sánh phiên bản mới với phiên bản hiện hành để quyết định có mở rộng hay không.\n- **quality gates** — Các tiêu chí kiểm tra mà phiên bản phải đạt trước khi được phép chuyển sang bước triển khai tiếp theo. \n\n#### Khuyến nghị \n\nTrong từng canary, hãy dùng đúng reasoning mode, structured-output surface và default request limits dự kiến ở provider platform đó. Giữ cấu hình hiện tại nếu một trong hai nền tảng chưa đạt quality gates. \n\n#### Tài liệu tham khảo \n\n- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Structured outputs",
    "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 51
 },
 {
  "no": 103,
  "id": 13317,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer. \n\nThe fleet will rename a widely used internal API inside one large repository and update its call sites. The plan assigns eight parallel agents, one to each package, and every package imports the interface definition from one shared module. Telemetry from the last comparable run shows merge conflicts concentrated in that shared module. The main branch must stay buildable throughout, and package agents need the final interface contract before they start. \n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Give the shared module to the agent whose package contains the most call sites."
   },
   {
    "key": "B",
    "text": "Freeze the shared module and instruct each agent to copy the definitions it needs into its package."
   },
   {
    "key": "C",
    "text": "Land the interface change in the shared module first, then fan out the call-site updates across the packages."
   },
   {
    "key": "D",
    "text": "Let all eight agents edit the shared module and resolve the conflicts in one final integration pass."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Land the interface change in the shared module first, then fan out the call-site updates across the packages.**\n- Đưa tên API mới vào module dùng chung và tạm giữ tên cũ dưới dạng alias hoặc hàm chuyển tiếp. Khi thay đổi tương thích này đã được merge, tám agent có thể cập nhật các điểm gọi trong package của mình dựa trên cùng một hợp đồng giao diện.\n\n#### Giải thích các phương án sai\n\n- **Give the shared module to the agent whose package contains the most call sites.** — Giao một agent phụ trách module dùng chung giúp giảm xung đột, nhưng cách chọn theo số điểm gọi chưa bảo đảm giao diện được chốt và merge trước khi các agent khác bắt đầu.\n- **Let all eight agents edit the shared module and resolve the conflicts in one final integration pass.** — Cả tám agent cùng sửa module đã tập trung xung đột ở lần chạy trước. Việc chờ đến cuối mới tích hợp cũng khiến các package bắt đầu khi hợp đồng giao diện chưa được chốt.\n- **Freeze the shared module and instruct each agent to copy the definitions it needs into its package.** — Sao chép định nghĩa tạo ra nhiều bản của cùng một hợp đồng. Các bản sao có thể lệch nhau, trong khi thay đổi API dùng chung vẫn chưa được thực hiện.\n\n#### Khái niệm chính\n\n**Parallel Change**, còn gọi là **expand–migrate–contract**, triển khai thay đổi giao diện qua ba bước. Thêm tên mới và giữ tên cũ để tương thích, chuyển các điểm gọi sang tên mới, rồi xóa tên cũ khi không còn nơi sử dụng. Trình tự này giữ cho nhánh chính build được giữa các lần merge.\n\n#### Khuyến nghị\n\nChạy CI cho thay đổi tương thích ở module dùng chung trước khi giao việc cho các agent. Cho mỗi agent bắt đầu từ commit đã chốt giao diện và cập nhật package được giao. Sau khi các thay đổi đã được merge, xác nhận không còn điểm gọi tên cũ rồi xóa lớp tương thích trong một thay đổi riêng.\n\n#### Tài liệu tham khảo\n\n- [Danilo Sato — Parallel Change](https://martinfowler.com/bliki/ParallelChange.html)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**call-site updates across, API, whose package contains, final integration pass, into its package, CI[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Danilo Sato — Parallel Change",
    "url": "https://martinfowler.com/bliki/ParallelChange.html"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 130
 },
 {
  "no": 104,
  "id": 13312,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer. \n\nThe injection gate at Nexora Systems went live three months ago at 0.91 precision. Since then the fleet moved to a newer model generation and the monorepo finished a framework migration. Override labels on blocked pull requests tripled, and the monthly shadow harness rerun scores the class at 0.74 precision. \n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Demote the class to advisory and requalify it against fresh blind adjudication."
   },
   {
    "key": "B",
    "text": "Require a second human approval on each override label."
   },
   {
    "key": "C",
    "text": "Retrain developers on the override procedure and keep the gate."
   },
   {
    "key": "D",
    "text": "Pin the fleet to the model generation the gate was calibrated on."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Demote the class to advisory and requalify it against fresh blind adjudication.**\n- Tạm chuyển lớp phát hiện này sang chế độ cảnh báo. Lấy mẫu pull request từ môi trường hiện tại và để chuyên gia gán nhãn độc lập mà không thấy kết quả của gate. Dùng các nhãn đó để xác định liệu lớp này có đủ tin cậy để chặn tự động trở lại hay không.\n\n#### Giải thích các phương án sai\n\n- **Require a second human approval on each override label.** — Thêm người phê duyệt làm tăng công sức xử lý mỗi lần ghi đè, trong khi các pull request hợp lệ vẫn có thể bị chặn nhầm.\n- **Retrain developers on the override procedure and keep the gate.** — Đào tạo có thể giúp ghi nhãn ghi đè nhất quán hơn, nhưng không giải quyết mức giảm precision trong lần đánh giá shadow.\n- **Pin the fleet to the model generation the gate was calibrated on.** — Quay lại mô hình cũ chỉ đảo ngược một thay đổi. Monorepo đã chuyển framework, nên kết quả hiệu chỉnh trước đây chưa đủ để xác nhận gate đáng tin cậy trên dữ liệu hiện tại.\n\n#### Khái niệm chính\n\n**Precision** là tỷ lệ trường hợp thực sự có vấn đề trong số các trường hợp bị gắn cờ. Precision 0,74 tương ứng với khoảng 26% dương tính giả trong số các trường hợp bị gắn cờ ở lần chạy shadow. **Blind adjudication** tạo nhãn tham chiếu bằng cách để chuyên gia đánh giá theo tiêu chí thống nhất mà không thấy kết quả của gate.\n\n#### Khuyến nghị\n\nChọn cả pull request bị gắn cờ và pull request không bị gắn cờ để đo precision và recall. Tiếp tục ghi nhận cảnh báo trong lúc đánh giá và chỉ khôi phục chặn tự động khi kết quả đạt tiêu chí đã định trước trên dữ liệu đại diện cho môi trường hiện tại.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Building strong safety evaluations](https://www.anthropic.com/research/building-strong-safety-evaluations)\n- [Google — Accuracy, recall, precision, and related metrics](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**fresh blind adjudication, second human approval, Retrain developers, model generation[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Building strong safety evaluations",
    "url": "https://www.anthropic.com/research/building-strong-safety-evaluations"
   },
   {
    "title": "Google — Accuracy, recall, precision, and related metrics",
    "url": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 125
 },
 {
  "no": 105,
  "id": 13313,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer. \n\nThe team deploys a first-responder agent for continuous integration failures on the main branch. The agent runs headless on every failed build, retries transient test failures, fixes formatting errors, and reverts commits that break compilation. You must choose the trigger that pages the on-call engineer instead of starting an automated fix. \n\nWhich trigger should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A merge commit that breaks compilation and reverts cleanly."
   },
   {
    "key": "B",
    "text": "A test suite that fails once and passes when the agent reruns it."
   },
   {
    "key": "C",
    "text": "A deployment job that fails while it holds credentials to the production release."
   },
   {
    "key": "D",
    "text": "A dependency update that changes formatting defaults and fails the style check."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **A deployment job that fails while it holds credentials to the production release.**\n- Báo ngay cho kỹ sư trực. Job có thông tin xác thực cấp quyền triển khai production, và trạng thái thất bại chưa cho biết bước nào đã thực hiện thành công. Kỹ sư trực cần kiểm tra trạng thái release trước khi quyết định chạy lại hoặc rollback.\n\n#### Giải thích các phương án sai\n\n- **A dependency update that changes formatting defaults and fails the style check.** — Đây là lỗi định dạng, thuộc phạm vi agent được phép sửa và kiểm tra lại.\n- **A merge commit that breaks compilation and reverts cleanly.** — Hoàn tác commit làm hỏng biên dịch nằm trong phạm vi tự động hóa đã nêu. Sau khi revert, agent có thể chạy lại build để xác nhận.\n- **A test suite that fails once and passes when the agent reruns it.** — Lần chạy lại đã thành công, phù hợp với quy trình xử lý lỗi test tạm thời của agent.\n\n#### Khái niệm chính\n\n**Human escalation** là chuyển sự cố cho người có thẩm quyền khi cách khắc phục có thể tác động đến production. Worktree cô lập giới hạn thay đổi trên bản sao mã nguồn. Quyền triển khai production cần được kiểm soát ở cấp môi trường triển khai.\n\n#### Khuyến nghị\n\nCấu hình lỗi của job có quyền triển khai production để báo ngay cho kỹ sư trực. Gửi kèm ID của workflow run, bước bị lỗi và đường dẫn đến log đã che thông tin xác thực để kỹ sư có thể kiểm tra trạng thái release.\n\n#### Tài liệu tham khảo\n\n- [GitHub — Deploying with GitHub Actions](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**production release, changes formatting defaults, compilation, agent reruns[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "GitHub — Deploying with GitHub Actions",
    "url": "https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 126
 },
 {
  "no": 106,
  "id": 13318,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer. \n\nThe team plans a dependency upgrade across the 200 repositories that Nexora Systems assigns to the fleet. The repositories do not share code, and the upgrade changes call sites in each one. The migration prompt and the verification steps remain untested against a real repository. \n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Migrate a pilot cohort of repositories first, refine the task definition, then fan out across the rest."
   },
   {
    "key": "B",
    "text": "Fan out one agent for each repository now and correct the task definition as failures arrive."
   },
   {
    "key": "C",
    "text": "Split every repository across four agents and start with the largest repositories."
   },
   {
    "key": "D",
    "text": "Assign one agent to migrate the repositories in sequence with the same task definition throughout."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Migrate a pilot cohort of repositories first, refine the task definition, then fan out across the rest.**\n- Thử nâng cấp trên một nhóm repository đại diện để xác nhận agent cập nhật đúng các điểm gọi và các bước kiểm tra phát hiện được lỗi. Dùng kết quả chạy thử để chỉnh prompt và quy trình xác minh trước khi giao song song các repository còn lại.\n\n#### Giải thích các phương án sai\n\n- **Split every repository across four agents and start with the largest repositories.** — Chia mỗi repository cho bốn agent làm tăng công sức điều phối và nguy cơ xung đột khi tích hợp. Bắt đầu với những repository lớn nhất cũng làm cho lần thử đầu tiên khó đánh giá hơn.\n- **Fan out one agent for each repository now and correct the task definition as failures arrive.** — Một agent cho mỗi repository là cách chia việc hợp lý sau khi chạy thử. Triển khai ngay có thể lặp lại cùng một lỗi trong prompt hoặc cùng một lỗ hổng kiểm tra trên nhiều repository.\n- **Assign one agent to migrate the repositories in sequence with the same task definition throughout.** — Chạy tuần tự làm chậm quá trình nâng cấp. Giữ nguyên mô tả nhiệm vụ cũng bỏ qua cơ hội sửa những thiếu sót phát hiện từ các repository đầu tiên.\n\n#### Khái niệm chính\n\n**Pilot cohort** là nhóm repository nhỏ được chọn để thử quy trình trên mã nguồn thật. **Fan-out** là giao song song các công việc độc lập. Trong tình huống này, repository là đơn vị chia việc tự nhiên vì mỗi repository có mã nguồn và các điểm gọi riêng.\n\n#### Khuyến nghị\n\nChọn nhóm chạy thử có các kiểu gọi API và cấu hình build khác nhau. Kiểm tra diff, chạy build và các test liên quan, rồi bổ sung vào mô tả nhiệm vụ những trường hợp agent bỏ sót. Khi nhóm chạy thử đạt tiêu chí, giao mỗi repository còn lại cho một agent và áp dụng cùng quy trình xác minh.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**repositories, task definition[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Use Claude Code in the cloud",
    "url": "https://code.claude.com/docs/en/claude-code-on-the-web"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 131
 },
 {
  "no": 107,
  "id": 10800,
  "type": "single",
  "select": 1,
  "question": "You are a staff software engineer at Nexora Systems. The engineering organization runs a fleet of coding agents for migrations, refactors, code review, and CI incident first response. Agents work on isolated worktrees, run unattended on schedules, and operate under managed settings your team defines. Generation outpaces human review, and the verification pipeline is yours to engineer.\n\nTwo migration agents run at the same time in separate worktrees of the same repository. Each agent runs the integration suite, and the suite starts a local database on one fixed port. Both agents report intermittent test failures, and each suite passes when its agent runs alone.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Retry the failing tests until both suites report a clean pass."
   },
   {
    "key": "B",
    "text": "Move both agents into one shared worktree with a single checkout and one database."
   },
   {
    "key": "C",
    "text": "Give each worktree its own database instance on a distinct port through an environment override."
   },
   {
    "key": "D",
    "text": "Run the two migrations in sequence instead of in parallel to avoid the shared database."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Cấp cho mỗi worktree một database instance và một port riêng bằng environment override. Claude Code dùng worktrees để cô lập các bản checkout. Trong đề, hai integration suites vẫn chạy trên cùng máy và cùng yêu cầu một port cố định. Trỏ mỗi suite tới đúng database instance của nó giải quyết tranh chấp mà hai migration vẫn có thể chạy song song. \n\n#### Giải thích các phương án sai \n\n- **Retry the failing tests until both suites report a clean pass.** — Retry có thể chạy đúng lúc fixed port vừa được giải phóng. Khi hai bộ kiểm thử chạy đồng thời lần nữa, chúng vẫn có thể tranh cùng port.\n- **Move both agents into one shared worktree with a single checkout and one database.** — Dùng shared worktree và database chung làm mất sự tách biệt giữa hai migration agents. Các bộ kiểm thử có thể ảnh hưởng nhau qua checkout hoặc dữ liệu kiểm thử dùng chung.\n- **Run the two migrations in sequence instead of in parallel to avoid the shared database.** — Chạy hai migrations lần lượt có thể tránh dùng database cùng lúc. Đổi lại, hai lần chạy không còn diễn ra đồng thời. \n\n#### Từ khóa\n\n- **worktree** — Thư mục riêng chứa bản mã được checkout từ cùng repository. Các tiến trình vẫn có thể dùng chung port trên máy chạy kiểm thử.\n- **environment override** — Cấu hình qua biến môi trường để mỗi integration suite kết nối tới database instance và port của mình. \n\n#### Khuyến nghị \n\nKhi integration suite chỉ lỗi lúc chạy song song, hãy kiểm tra port mà mỗi database instance dùng. Gán port riêng qua environment override và chạy đồng thời hai bộ kiểm thử để xác nhận mỗi bộ kết nối đúng nơi. \n\n#### Tài liệu tham khảo \n\n- [Common workflows — Run parallel sessions with worktrees](https://code.claude.com/docs/en/common-workflows#run-parallel-sessions-with-worktrees)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Common workflows — Run parallel sessions with worktrees",
    "url": "https://code.claude.com/docs/en/common-workflows#run-parallel-sessions-with-worktrees"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 53
 },
 {
  "no": 108,
  "id": 10755,
  "type": "single",
  "select": 1,
  "question": "You work as a platform engineer at HarvestPeak Foods. The company runs scheduled agents that reconcile supplier quality reports, watch production telemetry, and file exception summaries before each shift. Runs are unattended, must fail safe, and escalate to a human when evidence is ambiguous. Long reconciliations checkpoint so that a restart never repeats a completed posting.\n\nA reconciliation run crashed overnight and the scheduler restarted it from the last checkpoint. The morning review finds one supplier exception summary posted twice, and the run log shows a single run identifier. Each posting call received a synchronous success response, and the run wrote checkpoints on a fixed time interval.\n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The final posting completed after the last interval checkpoint and before the crash."
   },
   {
    "key": "B",
    "text": "The scheduler started a second run before the first container stopped."
   },
   {
    "key": "C",
    "text": "The checkpoint file was corrupted when the crash interrupted a write."
   },
   {
    "key": "D",
    "text": "The completion webhook was redelivered and started a second posting."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Posting cuối nhiều khả năng đã thành công sau interval checkpoint gần nhất và trước crash. Synchronous success response cho thấy nơi nhận đã báo thành công. Nếu checkpoint chưa ghi lần posting đó, scheduler có thể chạy lại cùng bước khi khôi phục cùng run. \n\n#### Giải thích các phương án sai \n\n- **The checkpoint file was corrupted when the crash interrupted a write.** — Checkpoint file bị hỏng có thể làm lỗi việc đọc trạng thái. Đề bài chỉ cho biết scheduler đã khôi phục từ checkpoint gần nhất. Khoảng thời gian từ lần lưu đó đến crash đủ để giải thích posting bị lặp.\n- **The scheduler started a second run before the first container stopped.** — Hai run chạy chồng nhau có thể cùng gửi một posting. Trong đề bài chỉ có một run identifier và scheduler đã tiếp tục từ checkpoint, nên việc lặp một bước trong cùng run có nhiều căn cứ hơn.\n- **The completion webhook was redelivered and started a second posting.** — Completion webhook được gửi lại có thể kích hoạt thêm một posting nếu hệ thống xử lý sự kiện đó như một yêu cầu mới. Đề bài ghi nhận synchronous success response và checkpoint recovery, nhưng không ghi nhận webhook nào được gửi lại. \n\n#### Từ khóa\n\n- **interval checkpoint** — Bản ghi tiến độ được lưu theo chu kỳ. Việc đã thành công giữa hai lần lưu có thể chưa xuất hiện trong bản ghi gần nhất.\n- **idempotency key** — Mã giữ nguyên cho mọi lần gửi lại của cùng một thao tác để nơi nhận nhận diện và xử lý yêu cầu lặp mà không tạo thêm posting. \n\n#### Khuyến nghị \n\nKhi thử nghiệm khôi phục, mô phỏng crash ngay sau khi posting báo thành công nhưng trước khi lưu checkpoint. Xác minh nơi nhận loại trùng khi retry dùng lại cùng idempotency key. Nếu nơi nhận không hỗ trợ, tra trạng thái posting ở đó trước khi quyết định gửi lại. \n\n#### Tài liệu tham khảo \n\n- [Build an orchestration mode](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-effort-example#journal-results-so-reruns-resume)\n- [Building always-on agents](https://claude.com/resources/articles/building-always-on-agents#event-inbox)\n- [Subscribe to webhooks](https://platform.claude.com/docs/en/managed-agents/webhooks#delivery-behavior)\n- [Develop an Inference hooks integration](https://platform.claude.com/docs/en/manage-claude/inference-hooks-endpoint#design-your-integration)\n- [Advisor: let a working agent consult a stronger model mid-turn](https://platform.claude.com/cookbook/managed-agents-cma-consult-an-advisor)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Build an orchestration mode",
    "url": "https://platform.claude.com/docs/en/build-with-claude/mid-conversation-effort-example#journal-results-so-reruns-resume"
   },
   {
    "title": "Building always-on agents",
    "url": "https://claude.com/resources/articles/building-always-on-agents#event-inbox"
   },
   {
    "title": "Subscribe to webhooks",
    "url": "https://platform.claude.com/docs/en/managed-agents/webhooks#delivery-behavior"
   },
   {
    "title": "Develop an Inference hooks integration",
    "url": "https://platform.claude.com/docs/en/manage-claude/inference-hooks-endpoint#design-your-integration"
   },
   {
    "title": "Advisor: let a working agent consult a stronger model mid-turn",
    "url": "https://platform.claude.com/cookbook/managed-agents-cma-consult-an-advisor"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 9
 },
 {
  "no": 109,
  "id": 10754,
  "type": "single",
  "select": 1,
  "question": "You work as a platform engineer at HarvestPeak Foods. The company runs scheduled agents that reconcile supplier quality reports, watch production telemetry, and file exception summaries before each shift. Runs are unattended, must fail safe, and escalate to a human when evidence is ambiguous. Long reconciliations checkpoint so that a restart never repeats a completed posting.\n\nDuring an overnight run, the telemetry watcher flags drift on one production line. The supplier report that could explain the drift has not arrived, and the agent cannot attribute the cause. Reconciliations already completed for other lines must stand, and the next shift starts in six hours.\n\nWhich escalation design should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Suspend every scheduled run across the fleet and page the shift lead to restart them after review."
   },
   {
    "key": "B",
    "text": "Post the affected line with the closest historical value and flag the substitution in the morning summary."
   },
   {
    "key": "C",
    "text": "Retry the supplier feed until the shift starts and file the exception summary without the affected line."
   },
   {
    "key": "D",
    "text": "Checkpoint the completed lines, hold the posting for the affected line, and page the shift lead with the collected evidence."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Ghi checkpoint cho các dây chuyền đã hoàn tất, giữ posting của dây chuyền có drift và gửi cảnh báo ngay cho shift lead kèm bằng chứng đã thu thập. Supplier report còn thiếu nên agent chưa thể xác định nguyên nhân. Cách này giữ kết quả đã hoàn tất và cho shift lead thời gian xử lý trước khi ca mới bắt đầu sau sáu giờ. \n\n#### Giải thích các phương án sai \n\n- **Post the affected line with the closest historical value and flag the substitution in the morning summary.** — Dùng giá trị lịch sử gần nhất tạo được posting và ghi lại việc thay thế trong báo cáo buổi sáng. Bằng chứng hiện có chưa xác nhận giá trị đó cho dây chuyền đang có drift, và ghi chú đến sau khi posting đã được thực hiện.\n- **Suspend every scheduled run across the fleet and page the shift lead to restart them after review.** — Dừng tất cả scheduled runs và gọi shift lead sẽ đưa vấn đề đến người phụ trách, nhưng cũng chặn công việc ở các dây chuyền khác dù bằng chứng thiếu chỉ ảnh hưởng đến posting của một dây chuyền.\n- **Retry the supplier feed until the shift starts and file the exception summary without the affected line.** — Retry supplier feed có thể lấy được báo cáo nếu báo cáo đến kịp. Chờ đến đầu ca rồi bỏ dây chuyền có drift khỏi exception summary khiến shift lead không nhận được cảnh báo trước ca về vấn đề còn tồn đọng. \n\n#### Từ khóa\n\n- **checkpoint** — Bản ghi tiến độ giúp tiến trình tiếp tục từ phần đã lưu sau khi dừng. Trong tình huống này, nó ghi nhận các dây chuyền đã hoàn tất.\n- **escalation** — Chuyển một vấn đề còn thiếu bằng chứng cho người có thể quyết định cách xử lý. \n\n#### Khuyến nghị \n\nKhi bằng chứng còn thiếu chỉ chặn một posting, lưu phần đã hoàn tất, giữ posting đó và gửi shift lead tín hiệu drift, báo cáo còn thiếu và thời hạn xử lý. \n\n#### Tài liệu tham khảo \n\n- [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents)\n- [Building always-on agents](https://claude.com/resources/articles/building-always-on-agents#permissions)\n- [Build an orchestration mode](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-effort-example#journal-results-so-reruns-resume)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Building effective AI agents",
    "url": "https://www.anthropic.com/research/building-effective-agents"
   },
   {
    "title": "Building always-on agents",
    "url": "https://claude.com/resources/articles/building-always-on-agents#permissions"
   },
   {
    "title": "Build an orchestration mode",
    "url": "https://platform.claude.com/docs/en/build-with-claude/mid-conversation-effort-example#journal-results-so-reruns-resume"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 8
 },
 {
  "no": 110,
  "id": 13294,
  "type": "single",
  "select": 1,
  "question": "You work as a platform engineer at HarvestPeak Foods. The company runs scheduled agents that reconcile supplier quality reports, watch production telemetry, and file exception summaries before each shift. Runs are unattended, must fail safe, and escalate to a human when evidence is ambiguous. Long reconciliations checkpoint so that a restart never repeats a completed posting. \n\nFinance compares the reconciliation agents' October token totals on the trace dashboard with the Usage and Cost Analytics API. The dashboard query takes one span per request, removes duplicates by trace ID and span ID, and sums gen_ai.usage.input_tokens and gen_ai.usage.output_tokens. Request counts match between the two sources, and short runs agree within one percent. The longest reconciliations, whose history the server summarizes as it nears the context limit, show about 18 percent fewer tokens on the dashboard. \n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Cache read tokens sit outside `gen_ai.usage.input_tokens`, so the query must add them to the total."
   },
   {
    "key": "B",
    "text": "Compaction tokens are reported outside `gen_ai.usage.*`"
   },
   {
    "key": "C",
    "text": "Reading one span layer per request misses the tokens recorded on the nested `anthropic.model_request` spans."
   },
   {
    "key": "D",
    "text": "Best-effort span delivery drops part of the spans of long runs before they reach the trace backend."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Compaction tokens are reported outside `gen_ai.usage.*`, so the query never adds them to the total.** Trên span `anthropic.messages.create`, Claude ghi token dùng để tóm tắt lịch sử trong `anthropic.usage.compaction.input_tokens` và `anthropic.usage.compaction.output_tokens`. Dashboard chỉ cộng hai trường `gen_ai.usage.*` trên span cấp request, nên bỏ sót phần token này dù vẫn đếm đúng số request.\n\n#### Giải thích các phương án sai\n\n- **Cache read tokens sit outside `gen_ai.usage.input_tokens`, so the query must add them to the total.** Trên span, `gen_ai.usage.input_tokens` đã bao gồm token đọc và ghi prompt cache. Cộng riêng cache read tokens sẽ đếm chúng hai lần.\n- **Best-effort span delivery drops part of the spans of long runs before they reach the trace backend.** Mất span có thể làm tổng thấp hơn, và số request khớp vẫn chưa loại trừ khả năng mất span con. Tuy nhiên, truy vấn hiện tại sẽ bỏ sót compaction tokens ngay cả khi mọi span đều đến đủ.\n- **Reading one span layer per request misses the tokens recorded on the nested `anthropic.model_request` spans.** Với Messages API, `anthropic.messages.create` và các span `anthropic.model_request` con ghi cùng phần token sử dụng cho các lượt gọi mô hình thông thường. Cộng cả hai sẽ đếm trùng. Phần còn thiếu nằm ở các trường compaction riêng hoặc ở span `anthropic.compaction`.\n\n#### Từ khóa\n\n- **Compaction** là bước server tóm tắt lịch sử khi hội thoại gần chạm giới hạn context. Bước tóm tắt dùng token và có số liệu sử dụng riêng.\n- **Span deduplication** dùng trace ID và span ID để mỗi span chỉ được tính một lần. Việc loại trùng không tự bổ sung các trường token mà truy vấn bỏ qua.\n\n#### Khuyến nghị\n\nNếu dùng span `anthropic.messages.create` làm nguồn duy nhất, cộng thêm hai trường `anthropic.usage.compaction.*`. Nếu dùng các span phía API theo từng bước, cộng `anthropic.model_request` và `anthropic.compaction` một lần mỗi span. Sau đó đối chiếu lại tổng token của các lượt dài với Usage and Cost Analytics API.\n\n#### Tài liệu tham khảo\n\n- [OpenTelemetry tracing for the Claude API](https://platform.claude.com/docs/en/manage-claude/opentelemetry#counting-tokens)\n- [OpenTelemetry span reference](https://platform.claude.com/docs/en/api/opentelemetry/spans)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "OpenTelemetry tracing for the Claude API",
    "url": "https://platform.claude.com/docs/en/manage-claude/opentelemetry#counting-tokens"
   },
   {
    "title": "OpenTelemetry span reference",
    "url": "https://platform.claude.com/docs/en/api/opentelemetry/spans"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 107
 },
 {
  "no": 111,
  "id": 13292,
  "type": "single",
  "select": 1,
  "question": "You work as a platform engineer at HarvestPeak Foods. The company runs scheduled agents that reconcile supplier quality reports, watch production telemetry, and file exception summaries before each shift. Runs are unattended, must fail safe, and escalate to a human when evidence is ambiguous. Long reconciliations checkpoint so that a restart never repeats a completed posting. \n\nLeadership asks for a service level objective for the HarvestPeak Foods reconciliation agents. Runs execute unattended overnight, and their value depends on complete exception summaries reaching shift leads before the morning shift starts. A draft objective targets p95 latency for each model call inside a run. \n\nWhich objective should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The proportion of scheduled runs that post a complete exception summary before the shift-start deadline."
   },
   {
    "key": "B",
    "text": "The mean token consumption of each reconciliation run measured against a fixed budget."
   },
   {
    "key": "C",
    "text": "The measured uptime of the API endpoint that the agents call overnight."
   },
   {
    "key": "D",
    "text": "The p95 latency of individual model calls measured across all overnight runs."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **The proportion of scheduled runs that post a complete exception summary before the shift-start deadline.** Lấy số scheduled runs đã đăng bản tổng hợp ngoại lệ đầy đủ vào nơi trưởng ca có thể xem trước giờ bắt đầu ca, chia cho tổng số scheduled runs trong kỳ đo. Chỉ số này phản ánh kết quả mà trưởng ca cần từ toàn bộ quy trình.\n\n#### Giải thích các phương án sai\n\n- **The measured uptime of the API endpoint that the agents call overnight.** Uptime cho biết API endpoint có sẵn để nhận yêu cầu hay không. API vẫn có thể hoạt động bình thường trong khi một lượt đối soát lỗi ở bước khác hoặc đăng bản tổng hợp trễ.\n- **The mean token consumption of each reconciliation run measured against a fixed budget.** Mean token consumption giúp theo dõi chi phí. Một lượt chạy có thể nằm trong ngân sách token nhưng vẫn đăng bản tổng hợp thiếu nội dung hoặc quá hạn.\n- **The p95 latency of individual model calls measured across all overnight runs.** p95 latency giúp phát hiện các lượt gọi mô hình chậm. Một lượt đối soát vẫn có thể trễ do chờ trong hàng đợi, thử lại hoặc lỗi khi đăng bản tổng hợp, dù các lượt gọi mô hình đều nhanh.\n\n#### Từ khóa\n\n- **Service level indicator (SLI)** là chỉ số đo được. Ở đây, đó là tỷ lệ scheduled runs đăng bản tổng hợp đầy đủ trước shift-start deadline.\n- **Service level objective (SLO)** là mức mục tiêu cho SLI trong một kỳ đo xác định.\n\n#### Khuyến nghị\n\nThống nhất với trưởng ca nội dung bắt buộc của một bản tổng hợp đầy đủ và thời hạn áp dụng cho từng ca. Dùng lịch chạy làm mẫu số để các lượt không khởi động vẫn được tính. Chỉ tính đạt khi bản tổng hợp đầy đủ đã đến được nơi trưởng ca xem trước thời hạn.\n\n#### Tài liệu tham khảo\n\n- [Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)\n- [Implementing SLOs](https://sre.google/workbook/implementing-slos/)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Service Level Objectives",
    "url": "https://sre.google/sre-book/service-level-objectives/"
   },
   {
    "title": "Implementing SLOs",
    "url": "https://sre.google/workbook/implementing-slos/"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 105
 },
 {
  "no": 112,
  "id": 13291,
  "type": "single",
  "select": 1,
  "question": "You work as a platform engineer at HarvestPeak Foods. The company runs scheduled agents that reconcile supplier quality reports, watch production telemetry, and file exception summaries before each shift. Runs are unattended, must fail safe, and escalate to a human when evidence is ambiguous. Long reconciliations checkpoint so that a restart never repeats a completed posting.\n\nThe harness appends the model's tool request and the tool result to the session log in one durable write after each posting call returns. A crash landed after a posting executed and before that write, and the resumed run executed the same posting again. You need the resumed run to distinguish a posting that never started from a posting with an unknown outcome.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Append a completion marker before the posting executes and the tool result after the call returns."
   },
   {
    "key": "B",
    "text": "Append the tool request before the posting executes and the tool result after the call returns."
   },
   {
    "key": "C",
    "text": "Append results on resume for postings that the postings system already shows as filed."
   },
   {
    "key": "D",
    "text": "Append the tool request and the tool result in one write after the following model turn."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Append the tool request before the posting executes and the tool result after the call returns.** Harness phải xác nhận tool request đã được lưu bền vững rồi mới gọi posting tool. Khi tool trả về, harness ghi tool result vào session log. Khi khôi phục, nếu chưa có tool request thì harness chưa gửi posting. Nếu có tool request mà chưa có tool result, posting có thể đã được thực hiện và cần đối soát trước khi thử lại.\n\n#### Giải thích các phương án sai\n\n- **Append a completion marker before the posting executes and the tool result after the call returns.** Completion marker sẽ báo đã hoàn tất quá sớm. Nếu hệ thống gặp sự cố sau khi ghi dấu này nhưng trước khi gọi tool, lượt chạy tiếp theo có thể bỏ qua một posting chưa thực hiện.\n- **Append the tool request and the tool result in one write after the following model turn.** Ghi một lần giúp lưu hai bản ghi cùng nhau, nhưng chờ thêm một lượt model còn kéo dài khoảng thời gian mà posting có thể đã thực hiện trong khi session log chưa có dấu vết.\n- **Append results on resume for postings that the postings system already shows as filed.** Đối soát với postings system giúp khôi phục kết quả của các posting đã ghi nhận. Tuy nhiên, nếu chưa lưu tool request, harness có thể thiếu mã để tra cứu đúng posting và phân biệt yêu cầu chưa gửi với yêu cầu chưa rõ kết quả.\n\n#### Từ khóa\n\n- **Unknown outcome** là trạng thái có tool request nhưng chưa có tool result. Posting có thể chưa được gửi hoặc đã hoàn tất trước khi hệ thống kịp lưu kết quả.\n- **Idempotency key** là mã ổn định cho một posting. Nếu postings system hỗ trợ mã này, việc gửi lại cùng mã sẽ không tạo posting trùng.\n\n#### Khuyến nghị\n\nLưu mã thao tác cùng tool request. Khi khôi phục, tra cứu mã đó trong postings system, hoặc dùng lại cùng idempotency key nếu hệ thống hỗ trợ chống trùng. Nếu vẫn chưa xác định được kết quả và không có cơ chế chống trùng, chuyển posting cho người phụ trách rà soát.\n\n#### Tài liệu tham khảo\n\n- [Scaling Managed Agents: Decoupling the brain from the hands](https://www.anthropic.com/research/managed-agents)\n- [Activity Definition — Idempotency](https://docs.temporal.io/activity-definition#idempotency)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Scaling Managed Agents: Decoupling the brain from the hands",
    "url": "https://www.anthropic.com/research/managed-agents"
   },
   {
    "title": "Activity Definition — Idempotency",
    "url": "https://docs.temporal.io/activity-definition#idempotency"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 104
 },
 {
  "no": 113,
  "id": 10756,
  "type": "single",
  "select": 1,
  "question": "You work as a platform engineer at HarvestPeak Foods. The company runs scheduled agents that reconcile supplier quality reports, watch production telemetry, and file exception summaries before each shift. Runs are unattended, must fail safe, and escalate to a human when evidence is ambiguous. Long reconciliations checkpoint so that a restart never repeats a completed posting.\n\nThe reconciliation agent runs as a loop of model turns and tool calls, and a host restart can stop the loop at any point. A resumed run must continue with its full history and must never repeat a completed posting.\n\nWhich persistence design should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The completed postings list alone, with the conversation restarted from the system prompt"
   },
   {
    "key": "B",
    "text": "The session identifier alone, with the conversation recalled from the model's memory on resume"
   },
   {
    "key": "C",
    "text": "Each turn's tool request logged before the call runs and its result after, in a durable log"
   },
   {
    "key": "D",
    "text": "The final assistant message of each cycle, with earlier tool calls re-run to rebuild results"
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- Ghi tool request trước khi gọi và tool result sau khi gọi vào durable log là lựa chọn gần nhất với yêu cầu. Sau restart, agent có thể đọc lại các tool results đã lưu.\n\n**Ghi chú:** Nếu posting thành công rồi host restart trước khi ghi tool result vào durable log, log chỉ có tool request. Tình trạng đó giống trường hợp posting chưa chạy, nên không đủ để quyết định có thử lại an toàn hay không. Không phương án nào nêu idempotency key có hiệu lực tại nơi nhận, atomic commit giữa posting và bản ghi hoàn tất, hoặc cách đối chiếu với nơi nhận. Phương án dùng durable log cũng không nêu việc lưu model turns không gọi tool để khôi phục đầy đủ lịch sử.\n\n#### Giải thích các phương án sai\n\n- **The final assistant message of each cycle, with earlier tool calls re-run to rebuild results** — Lưu final assistant message giữ lại câu trả lời cuối của mỗi chu kỳ nhưng bỏ sót các model turns khác. Chạy lại các tool calls trước đó để dựng lại kết quả có thể lặp một posting đã hoàn tất.\n- **The completed postings list alone, with the conversation restarted from the system prompt** — Lưu completed postings list cho agent tra các posting đã được ghi trong danh sách. Bắt đầu lại từ system prompt làm mất lịch sử hội thoại trước đó.\n- **The session identifier alone, with the conversation recalled from the model's memory on resume** — Một session identifier có thể dùng để tìm trạng thái đã lưu. Nếu chỉ giữ mã này và để model tự nhớ cuộc hội thoại thì agent thiếu bản ghi để khôi phục lịch sử hội thoại lẫn tool results.\n\n#### Từ khóa\n\n- **durable log** — Bản ghi vẫn đọc được sau restart, cho agent thấy tool requests nào đã có tool results được lưu.\n- **idempotency key** — Mã giữ nguyên qua các lần thử để dịch vụ nhận ra cùng một posting và tránh thực hiện trùng.\n\n#### Khuyến nghị\n\nLưu đầy đủ model turns, tool requests và tool results. Khi một posting thiếu tool result trong log, dùng lại cùng idempotency key nếu dịch vụ nhận hỗ trợ. Nếu dịch vụ không hỗ trợ, đối chiếu với bản ghi ở nơi nhận và chuyển cho người xử lý nếu vẫn chưa xác định được kết quả.\n\n#### Tài liệu tham khảo\n\n- [Activity Definition — Temporal Documentation](https://docs.temporal.io/activity-definition#idempotency)\n- [Persistence — LangGraph Documentation](https://docs.langchain.com/oss/python/langgraph/persistence#checkpointer-vs-store)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Activity Definition — Temporal Documentation",
    "url": "https://docs.temporal.io/activity-definition#idempotency"
   },
   {
    "title": "Persistence — LangGraph Documentation",
    "url": "https://docs.langchain.com/oss/python/langgraph/persistence#checkpointer-vs-store"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 10
 },
 {
  "no": 114,
  "id": 13293,
  "type": "single",
  "select": 1,
  "question": "You work as a platform engineer at HarvestPeak Foods. The company runs scheduled agents that reconcile supplier quality reports, watch production telemetry, and file exception summaries before each shift. Runs are unattended, must fail safe, and escalate to a human when evidence is ambiguous. Long reconciliations checkpoint so that a restart never repeats a completed posting. \n\nThe team is moving the reconciliation agents to a newer model generation in a change window that opens at 01:00. About 40 overnight reconciliations are mid-run at that time, and some still need five more hours of work before their exception summaries are due. During the previous upgrade, the team switched every running reconciliation to the new model at once. Several of those runs then applied supplier tolerance rules differently, because the earlier model had settled those rules only in its thinking. \n\nHow should you roll out the new model?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Switch every in-flight run to the new model on its next turn and resend the full conversation history."
   },
   {
    "key": "B",
    "text": "Strip earlier thinking blocks from the history of every in-flight run before switching it to the new model."
   },
   {
    "key": "C",
    "text": "Stop every in-flight run, discard its saved progress, and restart it from the beginning on the new model."
   },
   {
    "key": "D",
    "text": "Let in-flight runs finish on the current model and route new runs to the new one, shifting traffic gradually."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Let in-flight runs finish on the current model and route new runs to the new one, shifting traffic gradually.** Từ 01:00, giữ các in-flight runs trên model hiện tại, kể cả những lượt còn cần năm giờ xử lý. Bắt đầu dùng model mới cho một phần các lượt chạy mới, rồi tăng tỷ lệ khi kết quả đạt yêu cầu. Cách này giữ tiến độ của các lượt đang chạy và tránh việc đổi cách áp dụng supplier tolerance rules giữa chừng như lần nâng cấp trước.\n\n#### Giải thích các phương án sai\n\n- **Switch every in-flight run to the new model on its next turn and resend the full conversation history.** Gửi lại full conversation history cung cấp các tin nhắn và kết quả công cụ đã lưu. Tuy nhiên, khả năng đọc thinking blocks phụ thuộc vào cặp model, nên model mới có thể thiếu các quyết định về supplier tolerance rules chỉ tồn tại trong những khối đó.\n- **Stop every in-flight run, discard its saved progress, and restart it from the beginning on the new model.** Khởi động lại từ đầu giúp mỗi lượt chạy dùng một model xuyên suốt, nhưng làm mất tiến độ đã lưu, có thể khiến bản tổng hợp trễ hạn và tạo nguy cơ lặp lại posting đã hoàn tất nếu bỏ cả bản ghi đối soát.\n- **Strip earlier thinking blocks from the history of every in-flight run before switching it to the new model.** Xóa thinking blocks làm giảm phần lịch sử được gửi. Thao tác này cũng loại bỏ nơi model trước đã xác định cách áp dụng supplier tolerance rules, nên model mới vẫn có thể diễn giải các quy tắc khác đi.\n\n#### Từ khóa\n\n- **In-flight run** là lượt chạy đã bắt đầu và còn công việc chưa hoàn tất. Gắn model version với lượt chạy giúp hệ thống dùng lại đúng phiên bản khi khôi phục từ checkpoint.\n- **Thinking blocks** chứa thông tin suy luận của model. Khả năng đọc các khối từ model khác tùy thuộc vào cặp model. Các quyết định nghiệp vụ cần dùng lại nên được lưu rõ ràng trong checkpoint.\n\n#### Khuyến nghị\n\nLưu model version của từng lượt chạy trong checkpoint. Chuyển một phần lượt mới sang model mới và kiểm tra cách áp dụng supplier tolerance rules, độ đầy đủ của bản tổng hợp ngoại lệ và thời hạn gửi trước khi tăng tỷ lệ. Với các lượt chạy sau, lưu quy tắc đã áp dụng thành dữ liệu rõ ràng để có thể kiểm tra khi cần khôi phục.\n\n#### Tài liệu tham khảo\n\n- [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system#production-reliability-and-engineering-challenges)\n- [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "How we built our multi-agent research system",
    "url": "https://www.anthropic.com/research/multi-agent-research-system#production-reliability-and-engineering-challenges"
   },
   {
    "title": "Thinking",
    "url": "https://platform.claude.com/docs/en/build-with-claude/thinking"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 106
 },
 {
  "no": 115,
  "id": 12585,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites. \n\nA nightly eval scores 500 sampled production traces with a model grader. The night after a prompt change ships, the score drops 2.1 points, and the on-call engineer proposes an immediate rollback. Across the previous 30 nights with no pipeline changes, nightly scores moved within a 2.8-point band from grader variation and infrastructure noise.\n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Raise the nightly sample from 500 to 5,000 traces and rerun the eval once."
   },
   {
    "key": "B",
    "text": "Rerun the eval several times and compare the spread of scores against the measured noise band."
   },
   {
    "key": "C",
    "text": "Replace the model grader with a code-based grader before the next nightly run."
   },
   {
    "key": "D",
    "text": "Roll back the prompt change and confirm the score returns to the prior level."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Rerun the eval several times and compare the spread of scores against the measured noise band.** Điểm giảm 2,1 điểm chỉ sau một lượt đo, trong khi các đêm không đổi pipeline đã cho thấy khoảng dao động rộng 2,8 điểm. Chạy lại nightly eval nhiều lần để xem các điểm mới có liên tục thấp hơn baseline hay dao động quanh mức thường thấy.\n\n#### Giải thích các phương án sai\n\n- **Roll back the prompt change and confirm the score returns to the prior level.** Rollback khôi phục prompt cũ, nhưng ngay cả khi điểm tăng lại trong lượt tiếp theo, một lần tăng vẫn có thể do dao động thông thường. Điểm của một đêm chưa đủ để quy mức giảm cho prompt mới.\n- **Raise the nightly sample from 500 to 5,000 traces and rerun the eval once.** Mẫu lớn hơn có thể giảm dao động do chọn production traces. Một lượt chạy vẫn chưa cho thấy điểm dao động thế nào giữa các lượt do model grader hoặc hạ tầng.\n- **Replace the model grader with a code-based grader before the next nightly run.** Code-based grader có thể chấm nhất quán các tiêu chí có quy tắc rõ ràng. Đổi cách chấm lúc này làm điểm mới khó so sánh với baseline và chưa giải thích được mức giảm đã quan sát.\n\n#### Từ khóa\n\n- **Measured noise band** là khoảng điểm từng quan sát được khi pipeline giữ nguyên. Khoảng này cho biết mức dao động từng xảy ra với cách đo hiện tại.\n- **Model grader** là mô hình chấm đầu ra theo tiêu chí đã định. Điểm có thể khác giữa các lượt ngay cả khi đầu ra được chấm giống nhau.\n\n#### Khuyến nghị\n\nGiữ nguyên model grader và cấu hình chấm. Nếu có thể, chạy cả prompt cũ và prompt mới nhiều lần trên cùng bộ đầu vào. Nếu prompt mới liên tục cho điểm thấp hơn và mức chênh lệch lớn so với dao động thông thường, xem lại các đầu ra bị chấm thấp để quyết định có rollback hay không.\n\n#### Tài liệu tham khảo\n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 76
 },
 {
  "no": 116,
  "id": 10782,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nA retriever change made the program-notes route fabricate broadcast dates, and editors caught the fault two days later during sampling. The fix shipped, and the postmortem requires a gate that blocks recurrence before deployment.\n\nWhich gate should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A dashboard alert that fires when the fabricated-date rate rises on live traffic"
   },
   {
    "key": "B",
    "text": "A prompt instruction that tells the model to state dates only from retrieved text"
   },
   {
    "key": "C",
    "text": "An expanded editor sampling rotation that reviews twice the current share of outputs"
   },
   {
    "key": "D",
    "text": "A pre-deployment evaluation that replays the incident transcripts and fails on any fabricated date"
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- A pre-deployment evaluation that replays the incident transcripts and fails on any fabricated date. Chạy incident transcripts qua retriever và quy trình tạo program notes của phiên bản sắp triển khai. Đối chiếu từng broadcast date với nguồn và chặn triển khai nếu phiên bản đưa ra bất kỳ ngày nào không có căn cứ. Nhờ vậy nhóm kiểm tra được lỗi đã biết trước khi phiên bản xử lý live traffic. \n\n#### Giải thích các phương án sai \n\n- **A dashboard alert that fires when the fabricated-date rate rises on live traffic** — Dashboard alert có thể báo khi tỷ lệ fabricated dates tăng trên live traffic. Cảnh báo chỉ có tín hiệu sau khi phiên bản đã xử lý dữ liệu thật, nên không chặn được lần triển khai đầu tiên có lỗi.\n- **An expanded editor sampling rotation that reviews twice the current share of outputs** — Tăng editor sampling lên gấp đôi có thể giúp biên tập viên phát hiện lỗi sớm hơn sau khi triển khai. Phiên bản vẫn chưa được kiểm tra trước khi vào production.\n- **A prompt instruction that tells the model to state dates only from retrieved text** — Prompt instruction yêu cầu chỉ nêu ngày có trong retrieved text có thể giúp giảm lỗi. Lời dặn này không kiểm tra được phiên bản mới có lặp lại lỗi đã sửa hay không. \n\n#### Từ khóa\n\n- **pre-deployment evaluation** — Phép kiểm tra chạy trên phiên bản sắp triển khai, khi phiên bản chưa xử lý live traffic.\n- **regression eval** — Phép kiểm tra chạy lại tình huống lỗi đã biết để phát hiện khi thay đổi mới làm lỗi xuất hiện trở lại. \n\n#### Khuyến nghị \n\nSau khi sửa lỗi, giữ incident transcripts và các broadcast dates đã xác minh làm regression eval. Chạy lại eval với phiên bản sắp triển khai và chặn triển khai nếu lỗi xuất hiện trở lại. \n\n#### Tài liệu tham khảo \n\n- [Demystifying evals for AI agents — Anthropic](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#capability-vs-regression-evals)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents — Anthropic",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents#capability-vs-regression-evals"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 35
 },
 {
  "no": 117,
  "id": 12587,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nAcross one week, the team shipped a prompt revision, a model tier upgrade, and a new ingestion deduplication step. Editors now report degraded summaries and wrong tags, and the metrics do not isolate a single change.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Restore the last known-good configuration, then reintroduce each change through a canary evaluation."
   },
   {
    "key": "B",
    "text": "Disable one change each day on live traffic until the quality metrics recover."
   },
   {
    "key": "C",
    "text": "Roll back only the most recent change and watch the metrics for another week."
   },
   {
    "key": "D",
    "text": "Keep all three changes and recalibrate the quality judge thresholds to the new baseline."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Restore the last known-good configuration, then reintroduce each change through a canary evaluation.** Đưa pipeline về cấu hình đã cho chất lượng ổn định trước sự cố. Sau đó, lần lượt thử prompt revision, model tier upgrade và ingestion deduplication step trên một phần nhỏ live traffic. So sánh chất lượng bản tóm tắt và độ chính xác của nhãn với lưu lượng chạy cấu hình ổn định để xem lỗi có xuất hiện lại khi đưa vào từng thay đổi hay không.\n\n#### Giải thích các phương án sai\n\n- **Disable one change each day on live traffic until the quality metrics recover.** Tắt từng thay đổi có thể cung cấp manh mối, nhưng pipeline có thể tiếp tục tạo đầu ra lỗi trong lúc chờ qua từng ngày. Ngoài ra, lưu lượng giữa các ngày có thể khác nhau, khiến việc quy mức thay đổi chất lượng cho một thay đổi cụ thể trở nên khó hơn.\n- **Keep all three changes and recalibrate the quality judge thresholds to the new baseline.** Đổi quality judge thresholds có thể thay đổi số lần hệ thống báo lỗi, nhưng các bản tóm tắt kém và nhãn sai mà biên tập viên đã thấy vẫn cần được xử lý.\n- **Roll back only the most recent change and watch the metrics for another week.** Cách này có thể giúp nếu thay đổi mới nhất gây lỗi. Các metrics hiện chưa chỉ ra thay đổi nào, nên lỗi có thể tiếp diễn thêm một tuần nếu bắt nguồn từ một thay đổi trước đó hoặc từ sự kết hợp của nhiều thay đổi.\n\n#### Từ khóa\n\n- **Last known-good configuration** là cấu hình gần nhất đã được xác nhận cho chất lượng ổn định. Nó vừa là điểm khôi phục vừa là mốc so sánh khi thử lại các thay đổi.\n- **Canary evaluation** đưa một thay đổi vào một phần nhỏ live traffic để đo chất lượng trước khi mở rộng. Phần lưu lượng dùng cấu hình ổn định cung cấp kết quả để so sánh trong cùng thời gian.\n\n#### Khuyến nghị\n\nĐặt tiêu chí chấp nhận cho chất lượng bản tóm tắt và độ chính xác của nhãn trước mỗi canary evaluation. Nếu từng thay đổi đều đạt khi thử riêng, kiểm tra các thay đổi kết hợp trên một phần nhỏ live traffic trước khi mở rộng.\n\n#### Tài liệu tham khảo\n\n- [A postmortem of three recent issues](https://www.anthropic.com/research/a-postmortem-of-three-recent-issues)\n- [Claude Certified Developer – Professional Exam Guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "A postmortem of three recent issues",
    "url": "https://www.anthropic.com/research/a-postmortem-of-three-recent-issues"
   },
   {
    "title": "Claude Certified Developer – Professional Exam Guide",
    "url": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 78
 },
 {
  "no": 118,
  "id": 10783,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nAn engineer deployed a prompt change directly to full production traffic, and summary quality dropped for six hours before rollback. The blameless postmortem asks for one action that addresses the systemic cause.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Schedule a weekly review of production summary quality with the editors and the on-call."
   },
   {
    "key": "B",
    "text": "Route every prompt change through an evaluation gate and a canary stage before full traffic."
   },
   {
    "key": "C",
    "text": "Restrict prompt deployment permissions to the two most senior engineers."
   },
   {
    "key": "D",
    "text": "Require a second engineer to approve each prompt change before it deploys to production."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Route every prompt change through an evaluation gate and a canary stage before full traffic. Evaluation gate kiểm tra chất lượng trước khi phiên bản mới nhận yêu cầu thật. Sau khi qua gate, canary stage cho phiên bản đó xử lý một phần nhỏ production traffic để nhóm so sánh chất lượng tóm tắt với phiên bản hiện hành và dừng mở rộng nếu chất lượng giảm. \n\n#### Giải thích các phương án sai \n\n- **Require a second engineer to approve each prompt change before it deploys to production.** — Yêu cầu kỹ sư thứ hai phê duyệt giúp có thêm người xem xét. Việc phê duyệt chưa yêu cầu đo chất lượng hay thử trên một phần nhỏ production traffic trước khi mở rộng.\n- **Schedule a weekly review of production summary quality with the editors and the on-call.** — Weekly review giúp biên tập viên và người trực phát hiện vấn đề sau khi triển khai. Một prompt change vẫn có thể đi thẳng đến full traffic.\n- **Restrict prompt deployment permissions to the two most senior engineers.** — Giới hạn prompt deployment permissions cho hai kỹ sư cấp cao nhất chỉ thay đổi người được triển khai. Họ vẫn có thể đưa phiên bản thẳng tới full traffic mà chưa kiểm tra chất lượng. \n\n#### Từ khóa\n\n- **evaluation gate** — Bước kiểm tra chất lượng mà phiên bản phải đạt trước khi được phép xử lý yêu cầu thật.\n- **canary stage** — Bước cho phiên bản mới xử lý một phần nhỏ production traffic để so sánh với phiên bản hiện hành trước khi mở rộng. \n\n#### Khuyến nghị \n\nCho mỗi prompt change qua evaluation gate trước. Trong canary stage, so sánh chất lượng tóm tắt với phiên bản hiện hành. Nếu chất lượng giảm, dừng mở rộng và chuyển phần production traffic đó về phiên bản hiện hành. \n\n#### Tài liệu tham khảo \n\n- [Demystifying evals for AI agents — Anthropic](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#capability-vs-regression-evals)\n- [A postmortem of three recent issues](https://www.anthropic.com/research/a-postmortem-of-three-recent-issues#why-detection-was-difficult)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents — Anthropic",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents#capability-vs-regression-evals"
   },
   {
    "title": "A postmortem of three recent issues",
    "url": "https://www.anthropic.com/research/a-postmortem-of-three-recent-issues#why-detection-was-difficult"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 36
 },
 {
  "no": 119,
  "id": 12581,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nAn engineer packages the archive-tagging prompt and its tool definitions for the team's shared pattern library. Other pipeline teams adopt library patterns without contacting the authors. Two teams copied an earlier pattern that leaked tagging instructions into published output, and the library still has no admission standard.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Publish patterns but remove any pattern that causes a production incident."
   },
   {
    "key": "B",
    "text": "Admit patterns that carry a documented evaluation against a baseline and a reviewed failure-mode list."
   },
   {
    "key": "C",
    "text": "Gate patterns on a code review of prompts and tool definitions by one other engineer."
   },
   {
    "key": "D",
    "text": "Accept patterns after a trial period in the author's own production pipeline."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Admit patterns that carry a documented evaluation against a baseline and a reviewed failure-mode list.** Trước khi đưa pattern vào shared pattern library, hãy so sánh nó với cách gắn nhãn hiện tại trên cùng bộ transcript đại diện và ghi lại kết quả. Danh sách lỗi đã được rà soát giúp nhóm khác biết cần kiểm tra hành vi nào khi áp dụng pattern, chẳng hạn việc hướng dẫn gắn nhãn xuất hiện trong nội dung xuất bản.\n\n#### Giải thích các phương án sai\n\n- **Gate patterns on a code review of prompts and tool definitions by one other engineer.** Code review có thể phát hiện hướng dẫn mơ hồ hoặc lỗi trong tool definitions. Chỉ đọc nội dung vẫn thiếu kết quả kiểm thử cho thấy Claude thực sự tạo đầu ra gì trên các transcript đại diện.\n- **Accept patterns after a trial period in the author's own production pipeline.** Chạy thử cho thấy pattern hoạt động ra sao với dữ liệu và cấu hình của nhóm tác giả. Các nhóm khác vẫn cần kết quả so sánh với baseline và danh sách lỗi đã được rà soát để biết những gì cần kiểm tra trong pipeline của mình.\n- **Publish patterns but remove any pattern that causes a production incident.** Gỡ pattern sau sự cố giúp ngăn các lượt sử dụng mới. Khi đó, các nhóm đã sao chép pattern có thể đã xuất bản nội dung chứa hướng dẫn nội bộ.\n\n#### Từ khóa\n\n- **Baseline** là cách làm hiện tại dùng làm mốc so sánh. Chạy cả hai cách trên cùng bộ transcript giúp thấy chất lượng gắn nhãn hoặc tỷ lệ lỗi thay đổi ra sao.\n- **Reviewed failure-mode list** là danh sách các cách pattern có thể cho kết quả sai đã được rà soát. Ví dụ, Claude có thể gắn nhãn đúng nhưng vẫn chèn hướng dẫn nội bộ vào nội dung xuất bản.\n\n#### Khuyến nghị\n\nYêu cầu mỗi pattern có kết quả kiểm thử so với baseline và danh sách lỗi đã được rà soát trước khi đưa vào thư viện. Dùng sự cố trước đây làm ca kiểm thử có tiêu chí rõ ràng là nội dung xuất bản phải không chứa hướng dẫn gắn nhãn nội bộ.\n\n#### Tài liệu tham khảo\n\n- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Define success criteria and build evaluations",
    "url": "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 72
 },
 {
  "no": 120,
  "id": 10779,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nArchive tagging sends one short request for each transcript segment, and rate limit errors persist across whole surges. Surge telemetry shows the request rate limit at 97 percent, the input token limit at 35 percent, and the output token limit at 25 percent. Prompt caching already covers the shared tagging instructions.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Add jittered backoff to the tagging client and keep request volume unchanged."
   },
   {
    "key": "B",
    "text": "Ask for a higher input token limit ahead of the next surge."
   },
   {
    "key": "C",
    "text": "Extend prompt caching to the transcript segment text in each request."
   },
   {
    "key": "D",
    "text": "Combine consecutive transcript segments into fewer, larger tagging requests."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Gộp các transcript segments liên tiếp vào ít tagging requests hơn. Trong đợt cao điểm, requests per minute (RPM) ở mức 97% giới hạn, còn input tokens per minute (ITPM) và output tokens per minute (OTPM) mới ở mức 35% và 25%. Xử lý nhiều segment trong mỗi request giảm số lần gọi và tận dụng phần dung lượng token còn lại. \n\n#### Giải thích các phương án sai \n\n- **Ask for a higher input token limit ahead of the next surge.** — Tăng input token limit sẽ tăng dung lượng input tokens per minute (ITPM). Các tagging requests vẫn được gửi riêng cho từng segment nên áp lực lên requests per minute (RPM) không giảm.\n- **Add jittered backoff to the tagging client and keep request volume unchanged.** — Jittered backoff có thể giãn các lần thử lại sau khi bị giới hạn. Giữ nguyên cách gửi một request cho mỗi segment vẫn cần cùng số lượt gọi ban đầu để xử lý cả đợt.\n- **Extend prompt caching to the transcript segment text in each request.** — Prompt caching cho transcript text có thể giảm input tokens bị tính nếu các request tái sử dụng đúng prefix. Mỗi segment vẫn phát sinh một lượt gọi nên requests per minute (RPM) không giảm. \n\n#### Từ khóa\n\n- **requests per minute (RPM)** — Giới hạn số lượt gọi Messages API. Một request chứa nhiều segment vẫn là một lượt gọi.\n- **prompt caching** — Tái sử dụng input prefix trùng khớp để giảm xử lý lại và có thể giảm lượng token bị tính vào input token limit. \n\n#### Khuyến nghị \n\nThử gộp segment với ID riêng để đối chiếu mỗi tag với segment tương ứng. Tăng số segment mỗi request cho đến khi tốc độ gửi có đủ dư địa mà vẫn giữ input tokens per minute (ITPM) và output tokens per minute (OTPM) trong giới hạn. \n\n#### Tài liệu tham khảo \n\n- [Rate limits](https://platform.claude.com/docs/en/api/rate-limits#rate-limits)\n- [Rate limits](https://platform.claude.com/docs/en/api/rate-limits#response-headers)\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#cache-storage-and-sharing)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Rate limits",
    "url": "https://platform.claude.com/docs/en/api/rate-limits#rate-limits"
   },
   {
    "title": "Rate limits",
    "url": "https://platform.claude.com/docs/en/api/rate-limits#response-headers"
   },
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching#cache-storage-and-sharing"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 32
 },
 {
  "no": 121,
  "id": 10781,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nBefore a pipeline-wide rollout, you compare two summarization prompt variants on live traffic. Each variant runs against its own 400-trace sample drawn on different days, and the newer variant scores 1.6 points higher. Repeated scoring of an unchanged baseline shows a run-to-run spread of 2.4 points from grader variation and infrastructure noise.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The run-to-run spread shows the grader is unreliable and both variant scores are meaningless."
   },
   {
    "key": "B",
    "text": "The 1.6-point gap sits inside the measured noise band and does not demonstrate a quality difference."
   },
   {
    "key": "C",
    "text": "Drawing the two samples on different days removes traffic bias and validates the comparison."
   },
   {
    "key": "D",
    "text": "The newer variant improves summary quality and the pipeline-wide rollout can proceed."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Chênh lệch 1,6 điểm nằm trong khoảng biến động 2,4 điểm quan sát được khi chấm lại baseline không đổi, nên chưa chứng minh chất lượng khác nhau. Hai mẫu 400 trace được thu vào các ngày khác nhau nên sự khác nhau về traffic mix cũng có thể ảnh hưởng kết quả. \n\n#### Giải thích các phương án sai \n\n- **The run-to-run spread shows the grader is unreliable and both variant scores are meaningless.** — Run-to-run spread cho thấy điểm đo có biến động. Baseline có thể dao động do grader variation và infrastructure noise, nên đây là lý do để đo độ bất định của mức chênh, chưa đủ để kết luận hai điểm đều vô nghĩa.\n- **Drawing the two samples on different days removes traffic bias and validates the comparison.** — Lấy mẫu vào các ngày khác nhau cho phép quan sát traffic của từng ngày. Cách này có thể làm hai nhóm khác nhau về độ khó hoặc loại nội dung, khiến ảnh hưởng của prompt khó tách khỏi ảnh hưởng của traffic mix.\n- **The newer variant improves summary quality and the pipeline-wide rollout can proceed.** — Điểm của variant mới cao hơn trong lần đo này. Khoảng chênh vẫn nằm trong biến động quan sát được của baseline nên chưa đủ căn cứ để rollout toàn pipeline vì lý do chất lượng. \n\n#### Từ khóa\n\n- **run-to-run spread** — Mức biến động điểm giữa các lần chấm cùng một baseline, phản ánh mức dao động có thể xảy ra dù baseline không đổi.\n- **paired comparison** — Chạy cả hai variant trên cùng trace, rồi so sánh mức chênh điểm của từng cặp để giảm ảnh hưởng của việc mỗi mẫu có độ khó khác nhau. \n\n#### Khuyến nghị \n\nChạy lại cả hai variants trên cùng trace đại diện và tính confidence interval cho paired differences. Dùng mức chênh cùng độ bất định để quyết định liệu dữ liệu đã đủ cho rollout hay chưa. \n\n#### Tài liệu tham khảo \n\n- [A statistical approach to model evaluations](https://www.anthropic.com/research/statistical-approach-to-model-evals)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#an-overview-of-approaches-for-understanding-ai-agent-performance)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "A statistical approach to model evaluations",
    "url": "https://www.anthropic.com/research/statistical-approach-to-model-evals"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents#an-overview-of-approaches-for-understanding-ai-agent-performance"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 34
 },
 {
  "no": 122,
  "id": 12580,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nEchoPoint Media Works added a cache breakpoint after the summarizer system prompt two weeks ago, and fleet spend rose nine percent since the change. Usage telemetry shows cache creation tokens on 96 percent of requests and cache read tokens on three percent. The system prompt places the current date and the ingest batch identifier ahead of the shared instructions.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Remove the breakpoint and return the summarizer to uncached requests."
   },
   {
    "key": "B",
    "text": "Move the date and batch identifier after the breakpoint and open with the shared instructions."
   },
   {
    "key": "C",
    "text": "Add three more cache breakpoints across the tool definitions and instructions."
   },
   {
    "key": "D",
    "text": "Extend the cache lifetime on the summarizer prompt to the longer duration."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Move the date and batch identifier after the breakpoint and open with the shared instructions.** Đặt phần hướng dẫn chung ở đầu system prompt và đánh dấu cuối phần này bằng cache breakpoint. Khi ngày hoặc mã lô thay đổi ở phía sau, Claude vẫn có thể đọc lại phần hướng dẫn đã lưu. Số liệu 96% yêu cầu có cache creation tokens và chỉ 3% có cache read tokens cho thấy hệ thống thường xuyên ghi cache mới và hiếm khi dùng lại nội dung đã lưu.\n\n#### Giải thích các phương án sai\n\n- **Add three more cache breakpoints across the tool definitions and instructions.** Điểm đặt trước dữ liệu thay đổi có thể giúp dùng lại các tool definitions cố định. Tuy nhiên, điểm đặt sau phần hướng dẫn vẫn bao gồm ngày và mã lô khi hai giá trị đó đứng trước phần hướng dẫn.\n- **Remove the breakpoint and return the summarizer to uncached requests.** Quay về uncached requests giúp tránh phí ghi cache, nhưng cũng bỏ cơ hội đọc lại phần hướng dẫn chung với chi phí thấp hơn.\n- **Extend the cache lifetime on the summarizer prompt to the longer duration.** Cache lifetime dài hơn hữu ích khi cùng một nội dung được gửi lại sau khi cache cũ hết hạn. Trong tình huống này, ngày hoặc mã lô thay đổi làm phần đầu của prompt khác đi ngay cả khi cache vẫn còn hiệu lực. Thời hạn một giờ còn làm tăng chi phí mỗi lần ghi cache.\n\n#### Từ khóa\n\n- **Cache breakpoint** đánh dấu điểm kết thúc của phần đầu prompt được lưu. Claude xét nội dung từ đầu đến hết điểm này khi tìm bản đã lưu để dùng lại.\n- **Cache creation tokens** là token được ghi vào cache. **Cache read tokens** là token được lấy từ cache đã có và có giá thấp hơn token đầu vào thông thường.\n\n#### Khuyến nghị\n\nĐặt nội dung dùng chung trước cache breakpoint và dữ liệu thay đổi sau đó. Sau khi triển khai, theo dõi `cache_creation_input_tokens`, `cache_read_input_tokens` và chi phí trên mỗi yêu cầu tóm tắt để kiểm tra hiệu quả trên lưu lượng thực tế.\n\n#### Tài liệu tham khảo\n\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 71
 },
 {
  "no": 123,
  "id": 10780,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nEchoPoint Media Works plans to move the summarizer fleet from its current Sonnet-tier generation to the newest one next quarter. Finance asks for a spend forecast before the migration starts. The summarizer relies on cached prompt prefixes, and the newest generation tokenizes text differently.\n\nWhich forecasting approach should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Running the forecast on the first full week of live traffic after the migration"
   },
   {
    "key": "B",
    "text": "Extrapolating the next quarter from the last two quarters of summarizer spend"
   },
   {
    "key": "C",
    "text": "Replaying sampled summarizer traffic on the new generation and measuring tokens and cache reads"
   },
   {
    "key": "D",
    "text": "Multiplying current token counts by the price ratio between the two generations"
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Replay một mẫu summarizer traffic trên Sonnet generation đích trước migration và đo token usage cùng cache reads. Tokenizer mới có thể làm thay đổi số token trên cùng văn bản, và mỗi loại token có đơn giá riêng. Đo theo đúng cơ cấu sử dụng của model đích giúp lập dự báo trước khi đổi toàn fleet. \n\n#### Giải thích các phương án sai \n\n- **Multiplying current token counts by the price ratio between the two generations** — Nhân token counts hiện tại với price ratio chỉ thay đổi đơn giá. Phép tính vẫn giả định số token và tỷ trọng cache reads của model cũ áp dụng cho model mới.\n- **Running the forecast on the first full week of live traffic after the migration** — Tuần chạy live traffic đầy đủ đầu tiên sau migration có thể xác nhận chi phí thực tế. Kết quả đó có quá muộn để Finance dùng làm dự báo trước migration.\n- **Extrapolating the next quarter from the last two quarters of summarizer spend** — Dùng spend của hai quý gần nhất có thể phản ánh xu hướng lưu lượng của fleet hiện tại. Cách này không đo ảnh hưởng của tokenizer và cách tính phí cache trên model đích. \n\n#### Từ khóa\n\n- **tokenizer** — Cách model tách văn bản thành token. Hai generation có thể đếm số token khác nhau cho cùng văn bản.\n- **cache reads** — Input tokens lấy từ prefix đã cache. Đơn giá cho loại token này được tính riêng với cache writes và input tokens thông thường. \n\n#### Khuyến nghị \n\nReplay với tần suất gửi và mức tái sử dụng prefix gần với production để có cả cache reads lẫn cache writes. Áp đơn giá của model đích vào số đo theo từng loại token rồi nhân rộng theo lưu lượng dự kiến. \n\n#### Tài liệu tham khảo \n\n- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#cache-storage-and-sharing)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Pricing",
    "url": "https://platform.claude.com/docs/en/about-claude/pricing"
   },
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching#cache-storage-and-sharing"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 33
 },
 {
  "no": 124,
  "id": 10784,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nProgram note drafting fails intermittently with rate limit errors that name the output token limit. Completions average 300 tokens, and hourly telemetry shows output token volume far below the limit for every hour of the day. The pipeline starts one draft for every story in a wire batch as soon as the batch arrives.\n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The limiter reserves output capacity from the max_tokens value on each request."
   },
   {
    "key": "B",
    "text": "The limiter refills capacity only at minute boundaries and rejects mid-minute traffic."
   },
   {
    "key": "C",
    "text": "Cache reads on the shared drafting prefix count toward the output token limit."
   },
   {
    "key": "D",
    "text": "The wire batch starts every draft at once and exceeds the limit within one minute."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- The wire batch starts every draft at once and exceeds the limit within one minute là nguyên nhân có khả năng nhất. Claude API tính output tokens per minute (OTPM) khi model tạo token. Mỗi draft trung bình 300 token vẫn có thể góp vào một đợt tăng mạnh nếu nhiều draft được tạo đồng thời. Số liệu theo giờ có thể che khuất đợt tăng ngắn lúc wire batch đến. \n\n#### Giải thích các phương án sai \n\n- **The limiter refills capacity only at minute boundaries and rejects mid-minute traffic.** — Token bucket bổ sung dung lượng liên tục. API có thể giới hạn các đợt dồn yêu cầu ngắn mà không cần chờ tới đầu phút để bổ sung dung lượng.\n- **Cache reads on the shared drafting prefix count toward the output token limit.** — Cache reads trên shared drafting prefix thuộc phần tính input tokens. Output token limit tính các token mà mô hình mới tạo.\n- **The limiter reserves output capacity from the max_tokens value on each request.** — Claude API tính OTPM từ số token thực sự được tạo. Đặt max_tokens không giữ trước dung lượng tạo token khi gửi yêu cầu. \n\n#### Từ khóa\n\n- **output tokens per minute (OTPM)** — Giới hạn theo phút tính trên số token mà mô hình thực sự tạo ra.\n- **token bucket** — Cách theo dõi dung lượng còn lại để xử lý yêu cầu. Dung lượng được bổ sung liên tục theo thời gian. \n\n#### Khuyến nghị \n\nKhi gặp output token limit theo từng đợt, kiểm tra mức dùng output tokens qua các khoảng ngắn quanh lúc wire batch đến. Chia lượt bắt đầu draft theo thời gian để tránh dồn lượng token vào cùng một khoảng ngắn. \n\n#### Tài liệu tham khảo \n\n- [Rate limits — Claude Platform Docs](https://platform.claude.com/docs/en/api/rate-limits)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Rate limits — Claude Platform Docs",
    "url": "https://platform.claude.com/docs/en/api/rate-limits"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 37
 },
 {
  "no": 125,
  "id": 12584,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nThe archive tagging job at EchoPoint Media Works resends a 12,000-token labeling rubric with every request. August telemetry attributes 78 percent of the job's spend to input tokens from the repeated rubric and six percent to output tokens. Editors expect tags on new transcripts within five minutes of ingest.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Cache the labeling rubric as a stable prompt prefix across tagging requests."
   },
   {
    "key": "B",
    "text": "Shorten the tag output format for every tagging response."
   },
   {
    "key": "C",
    "text": "Route tagging requests to a Haiku-tier model and escalate low-confidence tags for review."
   },
   {
    "key": "D",
    "text": "Migrate the tagging job to the Batch API and collect results on a daily cycle."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Cache the labeling rubric as a stable prompt prefix across tagging requests.** Đặt labeling rubric 12.000 token ở đầu prompt, đánh dấu cuối phần này bằng cache breakpoint và đặt nội dung transcript sau đó. Khi yêu cầu sau có cùng prompt prefix và cache còn hiệu lực, Claude vẫn áp dụng đầy đủ labeling rubric với giá đọc cache thấp hơn giá input tokens thông thường. Tác vụ tiếp tục nhận kết quả theo từng yêu cầu.\n\n#### Giải thích các phương án sai\n\n- **Migrate the tagging job to the Batch API and collect results on a daily cycle.** Batch API có thể giảm chi phí bằng cách xử lý yêu cầu trong nền. Thu kết quả theo chu kỳ hằng ngày vượt quá thời hạn năm phút kể từ lúc nhận transcript.\n- **Route tagging requests to a Haiku-tier model and escalate low-confidence tags for review.** Haiku-tier model có thể giảm chi phí mỗi yêu cầu, nhưng cần kiểm chứng chất lượng gắn nhãn và thời gian xử lý các nhãn được chuyển đi rà soát. Prompt caching tác động trực tiếp vào phần input tokens lặp lại mà vẫn dùng mô hình hiện tại.\n- **Shorten the tag output format for every tagging response.** Định dạng ngắn hơn có thể giảm output tokens, vốn chỉ chiếm 6% chi phí. Phần labeling rubric lặp lại vẫn chiếm 78% chi phí theo số liệu hiện tại.\n\n#### Từ khóa\n\n- **Stable prompt prefix** là phần đầu của prompt giữ nguyên giữa các yêu cầu, dù nội dung transcript thay đổi.\n- **Prompt caching** lưu phần đầu của prompt đến hết cache breakpoint để yêu cầu sau có thể dùng lại với giá đọc cache thấp hơn khi nội dung khớp.\n\n#### Khuyến nghị\n\nSau khi bật prompt caching, theo dõi `cache_read_input_tokens`, chi phí trên mỗi transcript và thời gian từ lúc nhận transcript đến lúc có nhãn. Nếu ít yêu cầu đọc được cache, kiểm tra xem có dữ liệu thay đổi nào nằm trước cache breakpoint hay cache đã hết hạn giữa các yêu cầu.\n\n#### Tài liệu tham khảo\n\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)\n- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Batch processing",
    "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 75
 },
 {
  "no": 126,
  "id": 12579,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nThe interactive summarization endpoint and the archive tagging job share the same organization rate limits. During afternoon peaks the tagging job consumes most of the token allowance, and wire-feed summaries receive rate limit errors. The tagging job has no deadline shorter than one day.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Request a higher usage tier for the interactive workload at peak."
   },
   {
    "key": "B",
    "text": "Run the tagging job at reduced concurrency during afternoon peaks."
   },
   {
    "key": "C",
    "text": "Move archive tagging to the Batch API and keep wire summaries on standard requests."
   },
   {
    "key": "D",
    "text": "Raise the retry count on summarization requests and add random jitter."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Move archive tagging to the Batch API and keep wire summaries on standard requests.** Tác vụ gắn nhãn có thể chờ kết quả, nên có thể gửi qua Message Batches API để Claude xử lý trong nền và lấy kết quả sau. API này có rate limits riêng, giúp các yêu cầu tóm tắt tiếp tục dùng phần token của Messages API trong giờ cao điểm.\n\n#### Giải thích các phương án sai\n\n- **Run the tagging job at reduced concurrency during afternoon peaks.** Chạy ít yêu cầu gắn nhãn đồng thời có thể giảm áp lực trong giờ cao điểm. Hai tác vụ vẫn dùng chung organization rate limits, nên vẫn có thể tranh nhau phần token khi lưu lượng tăng.\n- **Request a higher usage tier for the interactive workload at peak.** Usage tier cao hơn có thể tăng giới hạn của tổ chức. Cả hai tác vụ vẫn có thể dùng phần token tăng thêm, nên cách này không dành riêng phần token đó cho các yêu cầu tóm tắt.\n- **Raise the retry count on summarization requests and add random jitter.** Random jitter giúp các yêu cầu thử lại vào những thời điểm khác nhau. Nếu tác vụ gắn nhãn vẫn dùng gần hết phần token, các lần thử lại có thể tiếp tục gặp rate limit errors và làm chậm phản hồi.\n\n#### Từ khóa\n\n- **Message Batches API** nhận một nhóm yêu cầu, xử lý trong nền và cho phép lấy kết quả sau. Yêu cầu chưa xử lý xong có thể hết hạn sau 24 giờ.\n- **Organization rate limits** giới hạn lượng yêu cầu hoặc token mà tổ chức có thể dùng trong một khoảng thời gian. Khi hai tác vụ dùng chung giới hạn, tác vụ này có thể dùng hết phần mà tác vụ kia cần.\n\n#### Khuyến nghị\n\nDùng Message Batches API cho tác vụ hàng loạt có thể chờ và dùng Messages API cho tác vụ cần phản hồi ngay. Nếu một số yêu cầu gắn nhãn hết hạn, kiểm tra kết quả rồi gửi lại riêng các yêu cầu đó.\n\n#### Tài liệu tham khảo\n\n- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)\n- [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Batch processing",
    "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
   },
   {
    "title": "Rate limits",
    "url": "https://platform.claude.com/docs/en/api/rate-limits"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 70
 },
 {
  "no": 127,
  "id": 12586,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nThe pipeline quality score fell two points overnight, inside its normal variance band. At the same time, editor rejections doubled on the program-notes route while other routes held steady.\n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Sample recent program-notes transcripts and read them against the route rubric."
   },
   {
    "key": "B",
    "text": "Ask the editors to double the sampling rate across every route."
   },
   {
    "key": "C",
    "text": "Treat the overnight dip as variance and re-check the aggregate score next week."
   },
   {
    "key": "D",
    "text": "Roll the whole pipeline back to the prior release before any transcript review."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Sample recent program-notes transcripts and read them against the route rubric.** Lấy mẫu transcript gần đây của program-notes route, đọc cùng các bản ghi chú được tạo và đối chiếu với route rubric. Cách này giúp kiểm tra liệu các lượt bị từ chối có chung một lỗi hay không, chẳng hạn bản ghi chú thêm chi tiết không có trong transcript.\n\n#### Giải thích các phương án sai\n\n- **Treat the overnight dip as variance and re-check the aggregate score next week.** Chờ thêm có thể giúp quan sát xu hướng của aggregate score. Điểm chung vẫn có thể che khuất vấn đề ở một route, trong khi editor rejections đã tăng gấp đôi ở program-notes route.\n- **Roll the whole pipeline back to the prior release before any transcript review.** Rollback đưa toàn bộ pipeline về bản trước, kể cả các route đang ổn định. Dữ liệu hiện tại cho biết nên kiểm tra route nào trước, nhưng chưa xác định nguyên nhân hay cho thấy cần rollback toàn bộ.\n- **Ask the editors to double the sampling rate across every route.** Tăng sampling rate trên toàn bộ pipeline giúp thu thêm dữ liệu, nhưng cũng tăng khối lượng rà soát ở các route đang ổn định. Kiểm tra theo route rubric ở nơi số lượt bị từ chối tăng sẽ giúp tìm lỗi cụ thể nhanh hơn.\n\n#### Từ khóa\n\n- **Aggregate score** gộp điểm của nhiều route. Khi các route khác giữ ổn định, vấn đề ở một route có thể chỉ làm điểm chung thay đổi nhẹ.\n- **Route rubric** là bộ tiêu chí dùng để đánh giá đầu ra của một route. Người rà soát dùng nó để xác định đầu ra đã đáp ứng hoặc vi phạm tiêu chí nào.\n\n#### Khuyến nghị\n\nBắt đầu với một mẫu gồm cả trường hợp được chấp nhận và bị từ chối gần đây của program-notes route. Đồng thời, kiểm tra số lượt bị từ chối trên tổng số bản được biên tập viên xem để biết tỷ lệ từ chối có tăng hay chỉ số lượng tăng vì có nhiều bản được xem hơn.\n\n#### Tài liệu tham khảo\n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 77
 },
 {
  "no": 128,
  "id": 12582,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nThe pipeline summarizes 40 wire feeds, and one regional feed carries three percent of daily traffic. A calibrated judge model grades a uniform random sample of 200 summaries each day, pooled into one score. A model upgrade last quarter degraded only the regional feed, the pooled score moved less than one point, and the regression stayed hidden for two weeks. You need a sampling design that surfaces a single-feed regression within one day.\n\nWhich sampling plan should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "A uniform random sample drawn only from feeds that editors flagged this week."
   },
   {
    "key": "B",
    "text": "A uniform random sample with pooled grades reported weekly instead of daily."
   },
   {
    "key": "C",
    "text": "A doubled uniform sampling rate on the day after each deployment."
   },
   {
    "key": "D",
    "text": "A stratified sample with a fixed daily quota of graded summaries from each feed."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **A stratified sample with a fixed daily quota of graded summaries from each feed.** Lấy ngẫu nhiên một số lượng bản tóm tắt đã định từ mỗi feed mỗi ngày, rồi tính điểm riêng cho từng feed. Nhờ vậy, nhóm có thể thấy điểm của regional feed giảm ngay trong báo cáo ngày, dù pooled score gần như đứng yên.\n\n#### Giải thích các phương án sai\n\n- **A uniform random sample with pooled grades reported weekly instead of daily.** Báo cáo tuần có thể làm điểm chung ổn định hơn, nhưng vẫn che khuất mức giảm ở một feed ít lưu lượng và không đáp ứng yêu cầu phát hiện trong một ngày.\n- **A uniform random sample drawn only from feeds that editors flagged this week.** Cách này tập trung lượt chấm vào các feed mà biên tập viên đã nghi ngờ. Một feed chưa được đánh dấu sẽ không có mẫu, nên lỗi mới ở đó có thể bị bỏ sót.\n- **A doubled uniform sampling rate on the day after each deployment.** Tăng tỷ lệ lấy mẫu giúp chấm thêm bản tóm tắt trong ngày đó. Cách này vẫn không bảo đảm số mẫu cho từng feed, và pooled score vẫn có thể che khuất mức giảm ở một feed ít lưu lượng.\n\n#### Từ khóa\n\n- **Stratified sample** chia các bản tóm tắt thành nhóm theo feed và chọn mẫu riêng trong mỗi nhóm.\n- **Pooled score** gộp điểm của các bản tóm tắt thành một điểm chung. Nếu mẫu chủ yếu đến từ các feed lớn, mức giảm ở một feed nhỏ chỉ tác động nhẹ đến điểm chung.\n\n#### Khuyến nghị\n\nSo sánh điểm hằng ngày của từng feed với baseline của chính feed đó. Chọn fixed daily quota đủ lớn để phát hiện mức giảm chất lượng mà nhóm quan tâm, rồi đặt cảnh báo theo từng feed.\n\n#### Tài liệu tham khảo\n\n- [Probability sampling](https://www150.statcan.gc.ca/n1/edu/power-pouvoir/ch13/prob/5214899-eng.htm)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Probability sampling",
    "url": "https://www150.statcan.gc.ca/n1/edu/power-pouvoir/ch13/prob/5214899-eng.htm"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 73
 },
 {
  "no": 129,
  "id": 12583,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nThe transcript tagging stage runs as an agentic loop that chooses its own tool calls on each run. Three months of trace data show that 96 percent of runs execute the same four tool calls in the same order. The remaining runs loop on retries and generate one third of the stage's model spend. Editors report identical tag quality across both groups.\n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Keep the agentic loop and add a retry cap to contain the loop spend."
   },
   {
    "key": "B",
    "text": "Split the stage into two parallel agents that divide the transcript archive between them."
   },
   {
    "key": "C",
    "text": "Rebuild the stage as a fixed sequence of the four observed model and tool calls."
   },
   {
    "key": "D",
    "text": "Move the tagging stage to a larger model tier and keep the agentic loop."
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Rebuild the stage as a fixed sequence of the four observed model and tool calls.** Để chương trình gọi mô hình và công cụ theo thứ tự đã quan sát. Cách này bỏ bước để mô hình tự quyết định gọi gì tiếp theo, đồng thời cho phép xử lý lỗi ở từng bước mà không lặp lại toàn bộ quá trình chọn công cụ.\n\n#### Giải thích các phương án sai\n\n- **Move the tagging stage to a larger model tier and keep the agentic loop.** Mô hình lớn hơn có thể xử lý đầu vào khó tốt hơn, nhưng điểm nghẽn quan sát được là các lần thử lại. Phương án này vẫn giữ agentic loop, trong khi hai nhóm lượt chạy có chất lượng gắn nhãn như nhau theo đánh giá của biên tập viên.\n- **Split the stage into two parallel agents that divide the transcript archive between them.** Chia kho transcript có thể giúp xử lý xong sớm hơn. Nếu mỗi agent vẫn dùng cùng agentic loop, việc chạy song song không xử lý nguyên nhân khiến một số lượt gọi mô hình nhiều lần.\n- **Keep the agentic loop and add a retry cap to contain the loop spend.** Retry cap giới hạn số lần thử lại và có thể giảm chi phí của những lượt chạy kéo dài. Mô hình vẫn phải tự chọn tool calls ngay cả với các lượt thường đi qua cùng bốn bước.\n\n#### Từ khóa\n\n- **Fixed sequence** là thứ tự các bước do chương trình quy định. Mô hình vẫn thực hiện phần việc được giao ở từng bước.\n- **Agentic loop** cho phép mô hình xem kết quả của bước vừa chạy rồi tự chọn tool call tiếp theo. Cách này hữu ích khi các đầu vào thực sự cần những chuỗi bước khác nhau.\n\n#### Khuyến nghị\n\nThử fixed sequence trên cả các transcript thông thường và các transcript từng kích hoạt nhiều lần thử lại. Khi triển khai trên một phần lưu lượng thực tế, so sánh chất lượng gắn nhãn, tỷ lệ hoàn thành và chi phí mô hình trên mỗi transcript trước khi mở rộng.\n\n#### Tài liệu tham khảo\n\n- [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Building effective AI agents",
    "url": "https://www.anthropic.com/research/building-effective-agents"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 74
 },
 {
  "no": 130,
  "id": 10778,
  "type": "single",
  "select": 1,
  "question": "You work as a senior software engineer at EchoPoint Media Works. The company runs a production pipeline that summarizes wire feeds, drafts program notes, and tags an archive of transcripts. Volume is high, editors sample outputs for quality, and the team measures cost and quality movements on live traffic rather than waiting for offline suites.\n\nThe wire summarization service reacts to rate limit errors only after they occur, and error bursts delay editor deadlines. The team wants the client to slow down before the organization reaches a limit. Every API response already flows into a shared metrics collector.\n\nWhich signal should you use?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The retry-after value carried on the most recent rate limit error"
   },
   {
    "key": "B",
    "text": "The rate limit response headers that report remaining capacity and reset time"
   },
   {
    "key": "C",
    "text": "The token totals from each response usage block summed against the tier limit"
   },
   {
    "key": "D",
    "text": "The count of rate limit errors across the trailing five minutes"
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Dùng rate limit response headers báo remaining capacity và reset time. Đọc các giá trị từ response thành công trong metrics collector cho phép client giảm tốc khi dung lượng gửi còn ít, trước khi Claude API phải trả lỗi giới hạn. \n\n#### Giải thích các phương án sai \n\n- **The token totals from each response usage block summed against the tier limit** — Cộng token totals từ usage blocks giúp theo dõi token đã dùng. Phép cộng đó không cho biết số request vẫn có thể gửi trong giới hạn hiện hành hoặc khi nào dung lượng được bổ sung đầy đủ.\n- **The count of rate limit errors across the trailing five minutes** — Đếm rate limit errors trong năm phút gần nhất đo số yêu cầu đã bị giới hạn. Chỉ số này chỉ thay đổi sau khi lỗi đã xảy ra.\n- **The retry-after value carried on the most recent rate limit error** — retry-after trên lỗi gần nhất cho biết cần chờ bao lâu trước khi thử lại yêu cầu bị giới hạn. Nó không báo dung lượng còn lại trước khi vượt giới hạn. \n\n#### Từ khóa\n\n- **remaining capacity** — Số request hoặc token vẫn còn khả dụng trong rate limit đang áp dụng tại thời điểm API tạo response.\n- **reset time** — Mốc mà rate limit tương ứng được bổ sung đầy đủ. Đây là thông tin để client lập lịch gửi tiếp. \n\n#### Khuyến nghị \n\nKhi remaining capacity của một giới hạn sát cạn, giảm tốc độ gửi của các worker dùng chung giới hạn đó. Nếu vẫn nhận rate limit error có retry-after, chờ đủ thời gian được chỉ định. \n\n#### Tài liệu tham khảo \n\n- [Rate limits](https://platform.claude.com/docs/en/api/rate-limits#response-headers)\n- [Rate limits](https://platform.claude.com/docs/en/api/rate-limits#rate-limits)\n- [Rate limits](https://platform.claude.com/docs/en/api/rate-limits#response-headers)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Rate limits",
    "url": "https://platform.claude.com/docs/en/api/rate-limits#response-headers"
   },
   {
    "title": "Rate limits",
    "url": "https://platform.claude.com/docs/en/api/rate-limits#rate-limits"
   },
   {
    "title": "Rate limits",
    "url": "https://platform.claude.com/docs/en/api/rate-limits#response-headers"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 31
 },
 {
  "no": 131,
  "id": 10804,
  "type": "single",
  "select": 1,
  "question": "You work as a site reliability engineer at BrightCart Retail. The company runs a storefront shopping assistant on the Claude API and a nightly batch pipeline that enriches the product catalog. Traffic peaks are sharp, latency targets are strict, and the integration layer must degrade gracefully when limits or failures occur. The assistant holds no payment or identity data; it works over the public catalog and order-status tools.\n\nA canary carries five percent of assistant traffic on the newest model generation while the rest stays on the current one. After six hours the canary shows error rate and latency unchanged from the baseline, output length down 40 percent, and tool-call frequency doubled on the same query mix. Shopper complaints show nothing unusual.\n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Hold the canary at five percent and investigate the length and tool-call shifts against transcripts."
   },
   {
    "key": "B",
    "text": "Raise the canary to half of traffic and monitor shopper complaints for a week."
   },
   {
    "key": "C",
    "text": "Roll the canary back to zero and cancel the model migration for this quarter."
   },
   {
    "key": "D",
    "text": "Increase the canary on schedule while error rate and latency hold at the baseline."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Giữ canary ở 5% và đọc transcripts của các yêu cầu tương đương từ hai nhóm. Error rate và latency ổn định nhưng output length giảm 40% và tool-call frequency tăng gấp đôi. Đối chiếu câu trả lời, tool calls và kết quả thực tế mới cho biết phiên bản mới làm việc hiệu quả hơn hay bỏ sót yêu cầu. \n\n#### Giải thích các phương án sai \n\n- **Increase the canary on schedule while error rate and latency hold at the baseline.** — Tăng canary theo lịch dựa vào error rate và latency sẽ mở rộng phạm vi thử. Hai chỉ số này không giải thích vì sao output length giảm hoặc tool-call frequency tăng.\n- **Raise the canary to half of traffic and monitor shopper complaints for a week.** — Tăng canary lên 50% và theo dõi shopper complaints trong một tuần cho nhiều khách tiếp xúc hơn với thay đổi chưa rõ tác động. Khiếu nại có thể bỏ sót vấn đề mà việc đọc transcripts sẽ phát hiện sớm hơn.\n- **Roll the canary back to zero and cancel the model migration for this quarter.** — Đưa canary về 0% giúp khách ngừng tiếp xúc với model mới. Hủy migration trong cả quý thì còn quá sớm vì chưa rõ thay đổi hành vi có làm giảm chất lượng hay không. \n\n#### Từ khóa\n\n- **canary** — Đợt thử phiên bản mới trên một phần nhỏ traffic để có thể so sánh với phiên bản hiện tại trước khi mở rộng.\n- **transcripts** — Bản ghi của từng lần tương tác, cho thấy câu hỏi, câu trả lời và các tool calls đã diễn ra. \n\n#### Khuyến nghị \n\nKhi canary có thay đổi hành vi dù error rate và latency ổn định, so sánh transcripts của các request tương đương giữa hai nhóm. Dùng kết quả để quyết định tiếp tục giữ, mở rộng hay rollback canary. \n\n#### Tài liệu tham khảo \n\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 57
 },
 {
  "no": 132,
  "id": 10806,
  "type": "single",
  "select": 1,
  "question": "You work as a site reliability engineer at BrightCart Retail. The company runs a storefront shopping assistant on the Claude API and a nightly batch pipeline that enriches the product catalog. Traffic peaks are sharp, latency targets are strict, and the integration layer must degrade gracefully when limits or failures occur. The assistant holds no payment or identity data; it works over the public catalog and order-status tools.\n\nA prompt update for the shopping assistant shipped at noon. Minutes later, the assistant recommends discontinued products, and support contacts rise. The previous prompt version is tagged in version control.\n\nWhat should you do next?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Add an output filter that blocks responses that name discontinued products."
   },
   {
    "key": "B",
    "text": "Roll back to the previous prompt version and keep the failing version with its traces."
   },
   {
    "key": "C",
    "text": "Edit the live prompt in place to remove the line you suspect caused the change."
   },
   {
    "key": "D",
    "text": "Hold the current version and start a root-cause investigation before any change."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Rollback về prompt version trước đã gắn thẻ, đồng thời giữ phiên bản vừa triển khai và các traces. Gợi ý sản phẩm ngừng bán xuất hiện ngay sau thay đổi; phục hồi phiên bản trước giúp giới hạn tác động trong lúc điều tra. Thời điểm xuất hiện là manh mối để so sánh hai phiên bản, chưa đủ để kết luận nguyên nhân. \n\n#### Giải thích các phương án sai \n\n- **Hold the current version and start a root-cause investigation before any change.** — Giữ prompt version hiện tại giúp đội điều tra ngay trên bản đang chạy. Khách vẫn có thể nhận gợi ý sai trong lúc đội tìm root cause.\n- **Edit the live prompt in place to remove the line you suspect caused the change.** — Sửa trực tiếp dòng bị nghi ngờ có thể loại bỏ lỗi nếu đoán đúng nguyên nhân. Đội sẽ đưa một prompt version chưa kiểm chứng vào production ngay khi sự cố đang xảy ra.\n- **Add an output filter that blocks responses that name discontinued products.** — Thêm output filter có thể chặn những phản hồi mà nó phát hiện có nhắc tới sản phẩm đã ngừng bán. Prompt version hiện tại vẫn chạy và output filter không giải thích được vì sao gợi ý sai xuất hiện sau lần cập nhật. \n\n#### Từ khóa\n\n- **rollback** — Thao tác khôi phục phiên bản chạy trước đó để nhanh chóng giảm ảnh hưởng của thay đổi mới.\n- **traces** — Bản ghi những gì hệ thống đã làm khi xử lý từng request, dùng để xem ở đâu và lúc nào hành vi thay đổi. \n\n#### Khuyến nghị \n\nKhi lỗi xuất hiện ngay sau prompt update và có bản trước đã được gắn tag, rollback rồi kiểm tra xem gợi ý sản phẩm đã ngừng bán có giảm hay không. Dùng traces đã lưu để tiếp tục tìm root cause. \n\n#### Tài liệu tham khảo \n\n- [Migration — Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/migration)\n- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Migration — Claude Managed Agents",
    "url": "https://platform.claude.com/docs/en/managed-agents/migration"
   },
   {
    "title": "Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 59
 },
 {
  "no": 133,
  "id": 10807,
  "type": "single",
  "select": 1,
  "question": "You work as a site reliability engineer at BrightCart Retail. The company runs a storefront shopping assistant on the Claude API and a nightly batch pipeline that enriches the product catalog. Traffic peaks are sharp, latency targets are strict, and the integration layer must degrade gracefully when limits or failures occur. The assistant holds no payment or identity data; it works over the public catalog and order-status tools.\n\nDaily spend for the BrightCart Retail storefront assistant doubled the day after a prompt template change shipped. Request volume, output length, and shopper traffic stayed flat. The usage report shows cache read input tokens near zero and uncached input tokens at twice the earlier level.\n\nWhat is the most likely cause?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The template change placed dynamic session content before the stable prompt prefix."
   },
   {
    "key": "B",
    "text": "Shoppers write longer messages after a recent storefront layout change."
   },
   {
    "key": "C",
    "text": "The template change doubled the length of the static system prompt."
   },
   {
    "key": "D",
    "text": "A retry loop in the integration layer sends each shopper request twice."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Dynamic session content xuất hiện trước stable prompt prefix là nguyên nhân có khả năng nhất. Claude chỉ tái sử dụng nội dung đã xử lý khi phần đầu đến cache breakpoint khớp. Nếu mỗi phiên thay đổi một giá trị trước mốc này, phần hướng dẫn dùng chung phía sau cũng mất lượt đọc cache. Điều đó giải thích vì sao chi phí tăng dù lượng yêu cầu vẫn như cũ. \n\n#### Giải thích các phương án sai \n\n- **Shoppers write longer messages after a recent storefront layout change.** — Tin nhắn dài hơn có thể làm tăng uncached input tokens, nhưng nếu chúng nằm sau breakpoint thì vẫn có thể dùng lại phần stable prompt prefix giống nhau.\n- **A retry loop in the integration layer sends each shopper request twice.** — Retry loop gửi mỗi request hai lần sẽ làm tăng số API requests được ghi nhận. Request volume trong tình huống vẫn không đổi.\n- **The template change doubled the length of the static system prompt.** — Static system prompt dài gấp đôi có thể gây cache miss ban đầu sau triển khai. Nếu nội dung mới đến breakpoint vẫn giống nhau giữa các request, các request sau có thể đọc lại cache đã tạo. \n\n#### Từ khóa\n\n- **stable prompt prefix** — Phần đầu của prompt giữ nguyên giữa các yêu cầu. Claude có thể dùng lại phần đã xử lý khi toàn bộ nội dung đến vị trí đánh dấu cache trùng khớp. \n\n#### Khuyến nghị \n\nNếu cache read input tokens giảm ngay sau khi đổi template, hãy so phần đầu của hai request liên tiếp. Đặt nội dung dùng chung trước breakpoint và chuyển dữ liệu thay đổi theo phiên xuống sau đó. \n\n#### Tài liệu tham khảo \n\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#cache-storage-and-sharing)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching#cache-storage-and-sharing"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 60
 },
 {
  "no": 134,
  "id": 10805,
  "type": "single",
  "select": 1,
  "question": "You work as a site reliability engineer at BrightCart Retail. The company runs a storefront shopping assistant on the Claude API and a nightly batch pipeline that enriches the product catalog. Traffic peaks are sharp, latency targets are strict, and the integration layer must degrade gracefully when limits or failures occur. The assistant holds no payment or identity data; it works over the public catalog and order-status tools.\n\nDuring a catalog release, the assistant's integration layer logs a spike in HTTP 400 invalid_request_error responses caused by a malformed tool definition. The retry middleware treats every non-200 response as transient and retries each failure five times with exponential backoff. Latency alarms fire while the malformed requests retry and fail.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Increase the retry count and extend the backoff ceiling for every error class"
   },
   {
    "key": "B",
    "text": "Add jitter to the exponential backoff schedule for retried requests"
   },
   {
    "key": "C",
    "text": "Restrict retries to rate limit, overload, and server errors, and surface invalid request errors immediately"
   },
   {
    "key": "D",
    "text": "Fail over to a secondary region after three consecutive failures on a route"
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Chỉ retry các lỗi tạm thời có khả năng phục hồi. Với HTTP 400 invalid_request_error trong đề, tool definition bị sai định dạng; gửi lại nguyên yêu cầu sau một khoảng chờ vẫn giữ nguyên lỗi. Báo lỗi ngay cho bên gọi, sửa định nghĩa rồi mới gửi lại. \n\n#### Giải thích các phương án sai \n\n- **Fail over to a secondary region after three consecutive failures on a route** — Failover sang secondary region sau ba lần lỗi có thể giúp khi sự cố chỉ xảy ra ở một region. Gửi cùng malformed tool definition sang region khác vẫn tạo ra request sai.\n- **Add jitter to the exponential backoff schedule for retried requests** — Thêm jitter giúp các lượt retry diễn ra lệch thời điểm và giảm số lần thử đồng thời. Nó chỉ đổi thời gian gửi, nên malformed tool definition vẫn gây lỗi HTTP 400.\n- **Increase the retry count and extend the backoff ceiling for every error class** — Tăng retry count và backoff ceiling cho mọi loại lỗi có thể cho dịch vụ thêm thời gian hồi phục sau lỗi tạm thời. Người dùng vẫn phải chờ lâu hơn khi cùng request sai được gửi đi nhiều lần. \n\n#### Từ khóa\n\n- **HTTP 400 invalid_request_error** — Phản hồi cho biết định dạng hoặc nội dung của request có vấn đề và cần sửa trước khi gửi lại.\n- **exponential backoff** — Cách tăng thời gian chờ theo cấp số nhân sau mỗi lần thử thất bại. \n\n#### Khuyến nghị \n\nCấu hình retry middleware để trả HTTP 400 invalid_request_error ngay cho bên gọi và chỉ dùng exponential backoff có giới hạn với lỗi tạm thời có thể thử lại. \n\n#### Tài liệu tham khảo \n\n- [Claude API errors](https://platform.claude.com/docs/en/api/errors)\n- [TypeScript SDK — Retries](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript#retries)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Claude API errors",
    "url": "https://platform.claude.com/docs/en/api/errors"
   },
   {
    "title": "TypeScript SDK — Retries",
    "url": "https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript#retries"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 58
 },
 {
  "no": 135,
  "id": 13310,
  "type": "single",
  "select": 1,
  "question": "You work as a site reliability engineer at BrightCart Retail. The company runs a storefront shopping assistant on the Claude API and a nightly batch pipeline that enriches the product catalog. Traffic peaks are sharp, latency targets are strict, and the integration layer must degrade gracefully when limits or failures occur. The assistant holds no payment or identity data; it works over the public catalog and order-status tools. \n\nDuring a flash sale, the model provider returns sustained HTTP 529 overloaded_error responses, and the circuit breaker for the assistant opens. Product pages still render, and the catalog search service is healthy. The team must decide what the assistant widget does while the breaker stays open. \n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Show an error banner and hide the assistant widget until the provider recovers"
   },
   {
    "key": "B",
    "text": "Retry each shopper request against the overloaded endpoint with a longer backoff ceiling"
   },
   {
    "key": "C",
    "text": "Serve cached answers for repeated questions and route product queries to catalog search with a limited-mode notice"
   },
   {
    "key": "D",
    "text": "Hold each shopper request in a queue and replay it when the breaker closes"
   }
  ],
  "correct": [
   "C"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Serve cached answers for repeated questions and route product queries to catalog search with a limited-mode notice**\n- Trả lời ngay các câu hỏi lặp lại bằng nội dung cache còn hiệu lực, chuyển truy vấn sản phẩm sang dịch vụ tìm kiếm danh mục và thông báo rằng trợ lý đang ở chế độ giới hạn. Cả hai đường xử lý đều hoạt động độc lập với API mô hình đang quá tải.\n\n#### Giải thích các phương án sai\n\n- **Show an error banner and hide the assistant widget until the provider recovers** — Ẩn widget giúp dừng các cuộc gọi mô hình, nhưng đồng thời làm mất những chức năng vẫn có thể phục vụ qua cache và tìm kiếm danh mục.\n- **Hold each shopper request in a queue and replay it when the breaker closes** — Xếp hàng buộc khách chờ trong luồng mua sắm tương tác. Phát lại toàn bộ hàng đợi khi breaker đóng còn có thể tạo một đợt tải mới ngay lúc nhà cung cấp vừa phục hồi.\n- **Retry each shopper request against the overloaded endpoint with a longer backoff ceiling** — Kéo dài thời gian chờ giữa các lần thử vẫn làm khách chờ và tiếp tục tạo tải lên endpoint đang quá tải nếu các lần thử đi qua breaker.\n\n#### Khái niệm chính\n\n**Graceful degradation** duy trì các chức năng còn khả dụng khi một dịch vụ phụ thuộc gặp lỗi. Circuit breaker ở trạng thái **open** chặn các cuộc gọi đến mô hình ngay lập tức để ứng dụng có thể chuyển sang phương án dự phòng.\n\n#### Khuyến nghị\n\nChỉ dùng cache cho câu trả lời dùng chung còn hiệu lực. Trả kết quả tìm kiếm trực tiếp từ danh mục cho truy vấn sản phẩm và hiển thị thông báo chế độ giới hạn trong widget. Khi breaker chuyển sang **half-open**, dùng một số ít yêu cầu thăm dò để xác nhận mô hình đã phục hồi trước khi khôi phục luồng bình thường.\n\n#### Tài liệu tham khảo\n\n- [Microsoft — Circuit Breaker pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker)\n- [Anthropic — Claude API errors](https://platform.claude.com/docs/en/api/errors)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**route product queries, API, assistant widget until, shopper request, shopper request against[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Microsoft — Circuit Breaker pattern",
    "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker"
   },
   {
    "title": "Anthropic — Claude API errors",
    "url": "https://platform.claude.com/docs/en/api/errors"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 123
 },
 {
  "no": 136,
  "id": 13307,
  "type": "single",
  "select": 1,
  "question": "You work as a site reliability engineer at BrightCart Retail. The company runs a storefront shopping assistant on the Claude API and a nightly batch pipeline that enriches the product catalog. Traffic peaks are sharp, latency targets are strict, and the integration layer must degrade gracefully when limits or failures occur. The assistant holds no payment or identity data; it works over the public catalog and order-status tools. \n\nDuring evening peaks the storefront assistant hits the input token limit while the request rate limit stays below half capacity. Every request sends the same tool definitions and merchandising instructions, followed by a short user message. The team wants added headroom before the upcoming sale without a tier spend commitment. \n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Hold peak requests in a queue until the next minute window opens."
   },
   {
    "key": "B",
    "text": "Enable prompt caching on the shared tool definitions and merchandising instructions."
   },
   {
    "key": "C",
    "text": "Compress each short user message before the request is sent."
   },
   {
    "key": "D",
    "text": "Route half of the evening traffic to a second model tier."
   }
  ],
  "correct": [
   "B"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Enable prompt caching on the shared tool definitions and merchandising instructions.**\n- Đặt điểm đánh dấu cache ở cuối phần nội dung dùng chung, ngay trước tin nhắn của người dùng. Khi cache hit, giới hạn ITPM có tính đến cache sẽ miễn tính các token đọc từ phần dùng chung. Nhờ đó, BrightCart có thêm dư địa xử lý yêu cầu giờ cao điểm trong tier hiện tại.\n\n#### Giải thích các phương án sai\n\n- **Route half of the evening traffic to a second model tier.** — Chuyển lưu lượng chỉ giúp nếu mô hình thứ hai có hạn mức token riêng còn dư. Mỗi yêu cầu vẫn gửi lại cùng phần nội dung dùng chung.\n- **Hold peak requests in a queue until the next minute window opens.** — Xếp hàng có thể dàn đều tải, nhưng làm tăng độ trễ và giữ nguyên số token tiêu thụ trên mỗi yêu cầu.\n- **Compress each short user message before the request is sent.** — Tin nhắn người dùng vốn đã ngắn. Nén phần này chỉ tiết kiệm ít token và bỏ qua phần định nghĩa công cụ cùng hướng dẫn bán hàng được lặp lại.\n\n#### Khái niệm chính\n\n**ITPM** giới hạn số token đầu vào mỗi phút, còn **RPM** giới hạn số yêu cầu mỗi phút. Với **cache-aware ITPM**, token đầu vào chưa được cache và token ghi vào cache được tính vào hạn mức. Token đọc từ cache được miễn tính.\n\n#### Khuyến nghị\n\nGiữ phần định nghĩa công cụ và hướng dẫn bán hàng ổn định giữa các yêu cầu. Đặt `cache_control` ở cuối khối hướng dẫn dùng chung rồi chạy thử với tải giờ cao điểm. Theo dõi `cache_read_input_tokens`, mức sử dụng ITPM và lỗi 429 do chạm giới hạn đầu vào.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Cache-aware ITPM](https://platform.claude.com/docs/en/api/rate-limits#cache-aware-itpm)\n- [Anthropic — Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**merchandising instructions, BrightCart, second model tier, minute window opens, user message before[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Cache-aware ITPM",
    "url": "https://platform.claude.com/docs/en/api/rate-limits#cache-aware-itpm"
   },
   {
    "title": "Anthropic — Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 120
 },
 {
  "no": 137,
  "id": 13308,
  "type": "single",
  "select": 1,
  "question": "You work as a site reliability engineer at BrightCart Retail. The company runs a storefront shopping assistant on the Claude API and a nightly batch pipeline that enriches the product catalog. Traffic peaks are sharp, latency targets are strict, and the integration layer must degrade gracefully when limits or failures occur. The assistant holds no payment or identity data; it works over the public catalog and order-status tools. \n\nHalfway through the month, daily spend for the BrightCart Retail assistant is three times the planned daily rate. Total requests rose 10 percent, while total input tokens tripled. Aggregate dashboards give no view of which traffic changed. You need cost alerting that separates anomalous usage from organic growth. \n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Break spend and request telemetry down by client segment and alert when a segment departs from its own baseline."
   },
   {
    "key": "B",
    "text": "Alert when total daily spend for the organization crosses a fixed fraction of the monthly budget."
   },
   {
    "key": "C",
    "text": "Raise the monthly cost budget to match the observed traffic level and review again next quarter."
   },
   {
    "key": "D",
    "text": "Throttle all assistant traffic for the rest of the month whenever daily spend crosses the planned daily rate."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Break spend and request telemetry down by client segment and alert when a segment departs from its own baseline.**\n- Theo dõi chi phí, số yêu cầu và token đầu vào trên mỗi yêu cầu theo từng nhóm client. So sánh mỗi nhóm với đường cơ sở của chính nhóm đó để phát hiện mức sử dụng bất thường và xác định nhóm cần điều tra.\n\n#### Giải thích các phương án sai\n\n- **Throttle all assistant traffic for the rest of the month whenever daily spend crosses the planned daily rate.** — Giới hạn toàn bộ lưu lượng ảnh hưởng cả các nhóm có mức sử dụng bình thường và không xác định được nhóm nào gây tăng chi phí.\n- **Alert when total daily spend for the organization crosses a fixed fraction of the monthly budget.** — Ngưỡng tổng chi tiêu có thể cảnh báo vượt ngân sách, nhưng không cho biết nhóm nào thay đổi hay mức tăng đến từ số yêu cầu hoặc số token trên mỗi yêu cầu.\n- **Raise the monthly cost budget to match the observed traffic level and review again next quarter.** — Tăng ngân sách chấp nhận mức chi mới khi nguyên nhân vẫn chưa rõ. Việc chờ đến quý sau cũng trì hoãn phát hiện các đợt tăng bất thường tiếp theo.\n\n#### Khái niệm chính\n\n**Per-segment baseline** là mức sử dụng thông thường của từng nhóm client trong các khung thời gian tương đương. Tổng token đầu vào tăng gấp ba trong khi số yêu cầu tăng 10%, nên token đầu vào trung bình trên mỗi yêu cầu tăng khoảng 2,73 lần. Số liệu tổng hợp chưa cho biết mức sử dụng trong từng nhóm thay đổi hay tỷ trọng lưu lượng giữa các nhóm thay đổi.\n\n#### Khuyến nghị\n\nGắn nhãn nhóm client trong telemetry ở lớp tích hợp. Lập đường cơ sở theo khung giờ tương đương cho chi phí, số yêu cầu và token đầu vào trên mỗi yêu cầu. Khi có cảnh báo, hiển thị nhóm bị ảnh hưởng, mức kỳ vọng và mức quan sát để đội vận hành biết cần điều tra ở đâu.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Usage and Cost API](https://platform.claude.com/docs/en/manage-claude/usage-cost-api)\n- [AWS — Getting started with Cost Anomaly Detection](https://docs.aws.amazon.com/cost-management/latest/userguide/getting-started-ad.html)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**request telemetry down, planned daily rate, organization crosses, observed traffic level[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Usage and Cost API",
    "url": "https://platform.claude.com/docs/en/manage-claude/usage-cost-api"
   },
   {
    "title": "AWS — Getting started with Cost Anomaly Detection",
    "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/getting-started-ad.html"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 121
 },
 {
  "no": 138,
  "id": 10809,
  "type": "single",
  "select": 1,
  "question": "You work as a site reliability engineer at BrightCart Retail. The company runs a storefront shopping assistant on the Claude API and a nightly batch pipeline that enriches the product catalog. Traffic peaks are sharp, latency targets are strict, and the integration layer must degrade gracefully when limits or failures occur. The assistant holds no payment or identity data; it works over the public catalog and order-status tools.\n\nShoppers report a blank response panel before storefront answers appear. Each answer combines prose text with a structured product-card block, and the storefront client renders product cards only from a complete card block that passes schema validation. The integration delivers the full response after generation completes. Telemetry shows six seconds of total generation for a typical answer, and time to first token at the API is under 500 milliseconds. You need to meet the following requirements:\n\n- Visible output starts within one second of each request.\n- Product cards render only from a complete card block that passes schema validation.\n\nWhat should you do?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Keep buffered delivery and move the storefront route to a faster model tier."
   },
   {
    "key": "B",
    "text": "Generate the prose and the card block in two sequential requests, and validate the block before it renders."
   },
   {
    "key": "C",
    "text": "Stream the response and render every token in the browser as it arrives."
   },
   {
    "key": "D",
    "text": "Stream the response, render the prose text on arrival, and hold the product-card block until validation passes."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- Stream the response: hiển thị prose text khi nhận từng phần, đồng thời giữ product-card block cho đến khi nhận đủ dữ liệu và hoàn thành schema validation. Hai phần có điều kiện hiển thị khác nhau: người mua có thể đọc câu trả lời ngay cả khi thẻ sản phẩm chưa sẵn sàng. Đo tại trình duyệt để biết chữ có thực sự xuất hiện trong một giây.\n\n#### Giải thích các phương án sai\n\n- **Generate the prose and the card block in two sequential requests, and validate the block before it renders.** — Hai sequential requests cho phép kiểm tra card block riêng, nhưng tự chúng không stream prose text và vẫn có thể để màn hình trống đến khi request đầu tạo xong câu trả lời.\n- **Keep buffered delivery and move the storefront route to a faster model tier.** — Buffered delivery vẫn đợi tạo xong toàn bộ response. Tình huống chưa cho thấy faster model tier có thể hoàn thành cả response trong một giây.\n- **Stream the response and render every token in the browser as it arrives.** — Render mọi token khi đến trình duyệt sẽ hiển thị cả phần product-card block chưa hoàn chỉnh hoặc chưa vượt qua schema validation.\n\n#### Từ khóa\n\n- **schema validation** — Bước kiểm tra xem dữ liệu của thẻ sản phẩm đã đủ các trường cần thiết và mỗi trường có đúng kiểu hay chưa. Chỉ hiển thị thẻ sau khi dữ liệu hoàn chỉnh vượt qua bước này.\n\n#### Khuyến nghị\n\nHiển thị prose text ngay khi phần chữ đầu tiên tới trình duyệt. Đo thời gian tới lúc người dùng thực sự thấy chữ; nếu product-card block chưa hoàn chỉnh hoặc không hợp lệ, tiếp tục giữ thẻ ngoài giao diện.\n\n#### Tài liệu tham khảo\n\n- [Streaming messages](https://platform.claude.com/docs/en/build-with-claude/streaming)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Streaming messages",
    "url": "https://platform.claude.com/docs/en/build-with-claude/streaming"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 62
 },
 {
  "no": 139,
  "id": 10808,
  "type": "single",
  "select": 1,
  "question": "You work as a site reliability engineer at BrightCart Retail. The company runs a storefront shopping assistant on the Claude API and a nightly batch pipeline that enriches the product catalog. Traffic peaks are sharp, latency targets are strict, and the integration layer must degrade gracefully when limits or failures occur. The assistant holds no payment or identity data; it works over the public catalog and order-status tools.\n\nStorefront traffic arrives in sharp evening peaks with quiet gaps between them. Dashboards show time to first token near four seconds for the first requests of each peak, then near 400 milliseconds for the remainder. Cache read counts start each peak at zero and climb within the first minute. The prompt prefix is stable and the breakpoint position stays fixed across the day.\n\nWhat should you conclude?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "The cached prefix expires during the quiet gaps between peaks."
   },
   {
    "key": "B",
    "text": "Peak concurrency exceeds a rate limit and slows the first requests."
   },
   {
    "key": "C",
    "text": "The storefront route needs a faster model tier during peaks."
   },
   {
    "key": "D",
    "text": "The breakpoint sits ahead of volatile content and never produces a cache write."
   }
  ],
  "correct": [
   "A"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng \n\n- Cached prefix có thể đã hết hạn giữa hai đợt cao điểm. Nếu khoảng nghỉ dài hơn cache TTL, yêu cầu đầu phải xử lý lại phần đầu của prompt; các yêu cầu kế tiếp mới có thể đọc lại phần đã lưu. Diễn biến này phù hợp với time to first token giảm từ khoảng bốn giây xuống 400 mili giây. Cần đối chiếu khoảng nghỉ với TTL thực tế để xác nhận. \n\n#### Giải thích các phương án sai \n\n- **The storefront route needs a faster model tier during peaks.** — Faster model tier có thể giảm thời gian xử lý nhưng không giải thích được vì sao cache reads bắt đầu bằng 0 rồi tăng ở mỗi peak.\n- **Peak concurrency exceeds a rate limit and slows the first requests.** — Peak concurrency có thể gây rate limit, nhưng không giải thích được vì sao cache reads vắng mặt lúc đầu rồi xuất hiện khi time to first token giảm.\n- **The breakpoint sits ahead of volatile content and never produces a cache write.** — Nếu breakpoint không bao giờ tạo cache write, các request sau trong peak cũng sẽ không đọc được cache entry cho prefix đó. Observed cache reads cho thấy entry đã có. \n\n#### Từ khóa\n\n- **time to first token** — Thời gian từ lúc gửi yêu cầu đến khi nhận token đầu tiên. So sánh thời gian này giữa đầu và giữa đợt cao điểm giúp nhận ra độ trễ khi hệ thống phải xử lý lại phần đầu của prompt. \n\n#### Khuyến nghị \n\nSo thời gian giữa hai lần dùng prefix với cache TTL thực tế. Nếu khoảng nghỉ vượt TTL và cache reads tăng lại sau yêu cầu đầu tiên, hãy tính cả độ trễ của lần khởi đầu đó khi lập kế hoạch cho giờ cao điểm. \n\n#### Tài liệu tham khảo \n\n- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#1-hour-cache-duration)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   [Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Prompt caching",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching#1-hour-cache-duration"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 61
 },
 {
  "no": 140,
  "id": 13311,
  "type": "single",
  "select": 1,
  "question": "You work as a site reliability engineer at BrightCart Retail. The company runs a storefront shopping assistant on the Claude API and a nightly batch pipeline that enriches the product catalog. Traffic peaks are sharp, latency targets are strict, and the integration layer must degrade gracefully when limits or failures occur. The assistant holds no payment or identity data; it works over the public catalog and order-status tools. \n\nThe team is adding a fallback path for the storefront assistant that runs a smaller model on Amazon Bedrock, for use when the Claude API path fails. Each primary request attaches the size guide through a Files API file_id and sets a thinking option that only the primary model accepts. In a failover drill, the team replays 200 recorded production requests unchanged against the fallback path, and all 200 are rejected. \n\nWhat should you do before the fallback path takes live traffic?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Retry each rejected request with exponential backoff until the fallback path starts to accept it."
   },
   {
    "key": "B",
    "text": "Request a higher Bedrock quota for the smaller model so the fallback path can absorb peak traffic."
   },
   {
    "key": "C",
    "text": "Point the fallback path at the Bedrock global endpoint so that any region can serve the requests."
   },
   {
    "key": "D",
    "text": "Rebuild fallback requests from features the fallback path supports, and run its model on your eval set."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Rebuild fallback requests from features the fallback path supports, and run its model on your eval set.**\n- Thay `file_id` của Files API bằng nội dung bảng hướng dẫn chọn cỡ ở định dạng mô hình dự phòng chấp nhận, chẳng hạn văn bản trích xuất. Bỏ tùy chọn `thinking` chỉ được mô hình chính hỗ trợ. Dùng bộ đánh giá để kiểm tra chất lượng câu trả lời của mô hình dự phòng.\n\n#### Giải thích các phương án sai\n\n- **Point the fallback path at the Bedrock global endpoint so that any region can serve the requests.** — Thay đổi cách định tuyến theo vùng vẫn giữ nguyên `file_id` và tùy chọn `thinking` không tương thích trong yêu cầu.\n- **Retry each rejected request with exponential backoff until the fallback path starts to accept it.** — Backoff có thể hữu ích với lỗi tạm thời. Gửi lại cùng payload vẫn giữ nguyên các trường khiến yêu cầu bị từ chối.\n- **Request a higher Bedrock quota for the smaller model so the fallback path can absorb peak traffic.** — Tăng quota có thể giúp xử lý nhiều yêu cầu hợp lệ hơn. Luồng dự phòng vẫn cần một payload mà endpoint và mô hình đích chấp nhận.\n\n#### Khái niệm chính\n\n**Fallback compatibility** phụ thuộc vào cả API đích và mô hình đích. Mã `file_id` của Files API và các tùy chọn dành riêng cho mô hình có thể không dùng được khi chuyển nhà cung cấp. Kiểm tra khả năng chấp nhận yêu cầu và đánh giá chất lượng câu trả lời là hai bước trước khi đưa fallback vào vận hành.\n\n#### Khuyến nghị\n\nPhát lại 200 yêu cầu qua bộ chuyển đổi dành cho Bedrock để xác nhận payload được chấp nhận. Sau đó, chạy bộ đánh giá trên luồng dự phòng thực tế, bao gồm các câu hỏi cần tra bảng chọn cỡ, rồi kiểm tra chất lượng và độ trễ trước khi chuyển lưu lượng thật.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Claude in Amazon Bedrock](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock)\n- [AWS — Extended thinking](https://docs.aws.amazon.com/bedrock/latest/userguide/claude-messages-extended-thinking.html)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**Rebuild fallback requests, Files API, Bedrock global endpoint, exponential backoff until, higher Bedrock quota, API[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Claude in Amazon Bedrock",
    "url": "https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock"
   },
   {
    "title": "AWS — Extended thinking",
    "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/claude-messages-extended-thinking.html"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 124
 },
 {
  "no": 141,
  "id": 13309,
  "type": "single",
  "select": 1,
  "question": "You work as a site reliability engineer at BrightCart Retail. The company runs a storefront shopping assistant on the Claude API and a nightly batch pipeline that enriches the product catalog. Traffic peaks are sharp, latency targets are strict, and the integration layer must degrade gracefully when limits or failures occur. The assistant holds no payment or identity data; it works over the public catalog and order-status tools. \n\nThree internal teams call the Claude API from one organization account: the storefront assistant, the catalog pipeline, and an experimentation group. Yesterday an experiment consumed the token allowance and the storefront assistant failed for 20 minutes. Leadership wants the assistant protected from internal traffic while capacity under the organization limit stays fully usable. \n\nWhat should you recommend?",
  "imageMissing": false,
  "options": [
   {
    "key": "A",
    "text": "Issue each team its own API key and alert on key-level consumption."
   },
   {
    "key": "B",
    "text": "Request a usage tier increase sized to the worst recorded experiment."
   },
   {
    "key": "C",
    "text": "Require the experimentation group to run jobs only during overnight hours."
   },
   {
    "key": "D",
    "text": "Create a workspace for each team and cap the pipeline and experimentation workspaces."
   }
  ],
  "correct": [
   "D"
  ],
  "yourAnswer": [],
  "result": "unanswered",
  "explanation": "#### Tóm tắt đáp án đúng\n\n- **Create a workspace for each team and cap the pipeline and experimentation workspaces.**\n- Tạo workspace riêng cho trợ lý bán hàng, pipeline danh mục và nhóm thử nghiệm. Đặt trần token mỗi phút cho hai workspace nội bộ dựa trên nhu cầu giờ cao điểm của trợ lý. Trợ lý có thể sử dụng phần hạn mức chung còn trống, kể cả khi hai nhóm nội bộ dùng ít hơn mức trần.\n\n#### Giải thích các phương án sai\n\n- **Issue each team its own API key and alert on key-level consumption.** — API key riêng giúp xác định nhóm nào tiêu thụ token. Cảnh báo vẫn có thể đến sau khi một nhóm đã dùng hết hạn mức chung.\n- **Require the experimentation group to run jobs only during overnight hours.** — Đổi lịch giảm khả năng trùng với giờ cao điểm, nhưng thử nghiệm ban đêm vẫn có thể dùng hết hạn mức chung trong khi trợ lý đang phục vụ khách.\n- **Request a usage tier increase sized to the worst recorded experiment.** — Nâng tier mở rộng hạn mức chung. Một thử nghiệm lớn hơn trong tương lai vẫn có thể dùng hết hạn mức đó.\n\n#### Khái niệm chính\n\n**Workspace rate limits** là mức trần sử dụng cho từng workspace. **Organization rate limits** áp dụng cho tổng lưu lượng của tổ chức. Mức trần của một workspace nội bộ không dành riêng công suất cho workspace đó, nên trợ lý có thể dùng phần công suất mà nhóm nội bộ chưa dùng.\n\n#### Khuyến nghị\n\nĐặt tổng mức trần token của hai workspace nội bộ đủ thấp để trợ lý có dư địa phục vụ tải cao điểm. Kiểm tra bằng cách chạy tải đồng thời và xác nhận hai workspace nội bộ bị giới hạn ở mức đã cấu hình trong khi trợ lý vẫn đáp ứng mục tiêu phục vụ.\n\n#### Tài liệu tham khảo\n\n- [Anthropic — Workspace limits](https://platform.claude.com/docs/en/manage-claude/workspaces#workspace-limits)\n- [Anthropic — Claude API rate limits](https://platform.claude.com/docs/en/api/rate-limits)  \n\n Tô vàng nối manh mối trong đề với đáp án đúng. Gạch đỏ chỉ ra cụm từ dễ gây nhầm trong phương án sai.   \n\n**Từ khóa**experimentation workspaces, API, during overnight hours, worst recorded experiment[Thảo luận câu này](https://discord.com/channels/1574811878947815425/1574816766495035522)",
  "references": [
   {
    "title": "Anthropic — Workspace limits",
    "url": "https://platform.claude.com/docs/en/manage-claude/workspaces#workspace-limits"
   },
   {
    "title": "Anthropic — Claude API rate limits",
    "url": "https://platform.claude.com/docs/en/api/rate-limits"
   },
   {
    "title": "Thảo luận câu này",
    "url": "https://discord.com/channels/1574811878947815425/1574816766495035522"
   }
  ],
  "origNo": 122
 }
];