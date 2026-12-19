import sys, subprocess, importlib.util, webbrowser, time, urllib.request, socket, os
from pathlib import Path
root = Path(__file__).resolve().parent
os.chdir(root)
if importlib.util.find_spec("aiohttp") is None:
    print("Installing multiplayer dependencies (first launch)...", flush=True)
    subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
with socket.socket() as sock:
    try: sock.bind(("0.0.0.0", 8080))
    except OSError: raise SystemExit("Port 8080 is already in use. Close the other server and retry.")
server = subprocess.Popen([sys.executable, "server.py"])
try:
    for _ in range(100):
        if server.poll() is not None: raise RuntimeError("Server stopped during startup.")
        try:
            with urllib.request.urlopen("http://127.0.0.1:8080/", timeout=1) as r:
                if r.status == 200: break
        except OSError: time.sleep(.2)
    else: raise RuntimeError("Server did not become ready.")
    print("Game ready. Keep this window open while playing. Press Ctrl+C to stop.", flush=True)
    webbrowser.open("http://localhost:8080/")
    server.wait()
except KeyboardInterrupt:
    pass
finally:
    if server.poll() is None:
        server.terminate()
        try: server.wait(timeout=5)
        except subprocess.TimeoutExpired: server.kill(); server.wait()
