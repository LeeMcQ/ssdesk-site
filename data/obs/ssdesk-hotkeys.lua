-- Sabbath Service Desk: hotkeys in OBS (https://ssdesk.online)
-- Keys set in OBS (Settings > Hotkeys) work while OBS is the window in front, so the person at OBS can move the slides.
-- Add it once: OBS > Tools > Scripts > + > this file. Needs the companion running, with Sabbath Service Desk open from it.
-- Each key asks the companion on this PC for http://localhost:7777/api/control/<command>. Nothing goes to the internet.
-- OBS is never held up: the request is sent without waiting (no blocking calls), from a timer.

local obs = obslua
local ffi = require("ffi")
local bit = require("bit")

local WIN = ffi.os == "Windows"
local MAC = ffi.os == "OSX" or ffi.os == "BSD"

-- id (kept by OBS with the scene collection: never change one), name in OBS's list, command
local KEYS = {
  { "ssdesk_next", "Slides: next", "next" },
  { "ssdesk_prev", "Slides: previous", "prev" },
  { "ssdesk_present", "Slides: present what is on Next", "present" },
  { "ssdesk_black", "Slides: black screen on / off", "black" },
  { "ssdesk_logo", "Slides: logo on / off", "logo" },
  { "ssdesk_clear", "Slides: clear the screen", "clear" },
  { "ssdesk_plan_next", "Plan: next part", "plan-next" },
  { "ssdesk_plan_prev", "Plan: previous part", "plan-prev" },
  { "ssdesk_music", "Hymn music: play / pause", "music-toggle" },
  { "ssdesk_music_fade", "Hymn music: fade out", "music-fade" },
}

local port = 7777
local ids = {}
local jobs = {}          -- requests on their way: { s = socket, data = text, t = ticks left }
local ticking = false
local C, INVALID

if WIN then
  ffi.cdef [[
    typedef uintptr_t SSD_SOCKET;
    struct ssd_in { short fam; unsigned short port; unsigned int addr; char zero[8]; };
    int WSAStartup(unsigned short v, void *data);
    int WSAGetLastError(void);
    SSD_SOCKET socket(int af, int type, int proto);
    int connect(SSD_SOCKET s, const void *name, int len);
    int send(SSD_SOCKET s, const char *buf, int len, int flags);
    int recv(SSD_SOCKET s, char *buf, int len, int flags);
    int closesocket(SSD_SOCKET s);
    int ioctlsocket(SSD_SOCKET s, long cmd, unsigned long *arg);
  ]]
  C = ffi.load("ws2_32")
  C.WSAStartup(0x0202, ffi.new("char[1024]"))
  INVALID = ffi.cast("SSD_SOCKET", -1)
else
  if MAC then ffi.cdef "struct ssd_in { unsigned char len; unsigned char fam; unsigned short port; unsigned int addr; char zero[8]; };"
  else ffi.cdef "struct ssd_in { unsigned short fam; unsigned short port; unsigned int addr; char zero[8]; };" end
  ffi.cdef [[
    int socket(int af, int type, int proto);
    int connect(int s, const void *name, unsigned int len);
    long send(int s, const char *buf, size_t len, int flags);
    long recv(int s, char *buf, size_t len, int flags);
    int close(int s);
    int fcntl(int s, int cmd, ...);
    int setsockopt(int s, int level, int name, const void *val, unsigned int len);
  ]]
  C = ffi.C
end

local function shut(s) if WIN then C.closesocket(s) else C.close(s) end end

local function open()
  local s = C.socket(2, 1, 6)                       -- AF_INET, SOCK_STREAM, TCP
  if WIN then
    if s == INVALID then return nil end
    C.ioctlsocket(s, bit.tobit(0x8004667E), ffi.new("unsigned long[1]", 1))   -- FIONBIO: never wait
  else
    if s < 0 then return nil end
    C.fcntl(s, 4, ffi.cast("int", MAC and 4 or 2048))                         -- F_SETFL, O_NONBLOCK
    if MAC then C.setsockopt(s, 0xffff, 0x1022, ffi.new("int[1]", 1), 4) end -- SO_NOSIGPIPE: a closed companion must not stop OBS
  end
  local a = ffi.new("struct ssd_in")
  if MAC then a.len = 16 end
  a.fam = 2
  a.port = bit.bor(bit.lshift(bit.band(port, 255), 8), bit.rshift(port, 8))
  a.addr = 0x0100007F                               -- 127.0.0.1: only this PC
  C.connect(s, a, 16)                               -- answers "in progress"; sending works once it is connected
  return s
end

local buf = ffi.new("char[512]")
local function tick()
  for i = #jobs, 1, -1 do
    local j = jobs[i]
    j.t = j.t - 1
    if j.data then
      if tonumber(C.send(j.s, j.data, #j.data, (not WIN and not MAC) and 0x4000 or 0)) == #j.data then j.data = nil end
    else
      local n = tonumber(C.recv(j.s, buf, 512, 0))
      if n and n > 0 then                           -- the answer's first line, e.g. "HTTP/1.1 503 …"
        local code = tonumber(ffi.string(buf, n):match("^HTTP/%d%.%d (%d+)"))
        if code == 503 then obs.script_log(obs.LOG_WARNING, "Sabbath Service Desk is not open on this PC. Open http://localhost:" .. port .. "/")
        elseif code == 409 then obs.script_log(obs.LOG_WARNING, "Sabbath Service Desk could not do “" .. j.op .. "” now.") end
        j.t = 0
      elseif n == 0 then j.t = 0 end
    end
    if j.t <= 0 then
      if j.data then obs.script_log(obs.LOG_WARNING, "The companion did not answer on port " .. port .. ". Start it on this PC.") end
      shut(j.s); table.remove(jobs, i)
    end
  end
  if #jobs == 0 then obs.timer_remove(tick); ticking = false end
end

local function press(op)
  if #jobs > 20 then return end
  local s = open()
  if not s then return end
  jobs[#jobs + 1] = { s = s, op = op, t = 200, data = "GET /api/control/" .. op .. " HTTP/1.1\r\nHost: localhost:" .. port .. "\r\nConnection: close\r\n\r\n" }
  if not ticking then ticking = true; obs.timer_add(tick, 20) end
end

function script_description()
  return "<b>Sabbath Service Desk hotkeys</b><p>Now open <b>Settings → Hotkeys</b> in OBS, type <b>Sabbath</b> in the search box and choose your keys.</p>"
    .. "<p>The companion must be running on this PC, with Sabbath Service Desk open from it.</p>"
end

function script_defaults(settings) obs.obs_data_set_default_int(settings, "port", 7777) end

function script_properties()
  local p = obs.obs_properties_create()
  obs.obs_properties_add_int(p, "port", "Companion port (normally 7777)", 1024, 65535, 1)
  return p
end

function script_update(settings)
  local n = tonumber(obs.obs_data_get_int(settings, "port")) or 0
  port = (n >= 1024 and n <= 65535) and n or 7777
end

function script_load(settings)
  for _, k in ipairs(KEYS) do
    local op = k[3]
    ids[k[1]] = obs.obs_hotkey_register_frontend(k[1], "Sabbath Service Desk – " .. k[2], function(down) if down then press(op) end end)
    local a = obs.obs_data_get_array(settings, k[1])
    obs.obs_hotkey_load(ids[k[1]], a)
    obs.obs_data_array_release(a)
  end
end

function script_save(settings)
  for _, k in ipairs(KEYS) do
    local a = obs.obs_hotkey_save(ids[k[1]])
    obs.obs_data_set_array(settings, k[1], a)
    obs.obs_data_array_release(a)
  end
end

function script_unload()
  for _, j in ipairs(jobs) do shut(j.s) end
  jobs = {}
end
