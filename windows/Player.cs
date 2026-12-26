using System;
using System.Drawing;
using System.IO;
using System.Threading.Tasks;
using System.Diagnostics;
using System.Reflection;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly: AssemblyTitle("空中圣阁：议会纪事")]
[assembly: AssemblyProduct("空中圣阁：议会纪事")]
[assembly: AssemblyVersion("1.0.0.0")]

internal static class Entry
{
    internal static readonly string Base = AppDomain.CurrentDomain.BaseDirectory;
    internal static readonly string Runtime = Path.Combine(Base, "runtime");
    internal static bool Probe;
    internal static bool Lan = false;
    [System.Runtime.InteropServices.DllImport("user32.dll")]
    private static extern bool SetProcessDPIAware();

    [STAThread]
    static void Main(string[] args)
    {
        AppDomain.CurrentDomain.AssemblyResolve += (source, evt) =>
        {
            var name = new AssemblyName(evt.Name).Name;
            if (name != "Microsoft.Web.WebView2.Core" && name != "Microsoft.Web.WebView2.WinForms") return null;
            return Assembly.LoadFrom(Path.Combine(Runtime, name + ".dll"));
        };
        SetProcessDPIAware();
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Probe = Array.IndexOf(args, "--verify-window") >= 0;
#if LAN
        Lan = !Probe;
#endif
        if (Lan && MessageBox.Show(
            "此入口会允许同一网络的设备连接本机议会服务。请仅在可信的局域网内使用。\n\n关闭窗口后房间即解散。只想单机游玩，请使用「空中圣阁」。",
            "开启局域网联机？", MessageBoxButtons.OKCancel, MessageBoxIcon.Information, MessageBoxDefaultButton.Button2) != DialogResult.OK) return;
        try { Run(); } catch (Exception e) { Report(e); }
    }

    [System.Runtime.CompilerServices.MethodImpl(System.Runtime.CompilerServices.MethodImplOptions.NoInlining)]
    private static void Run()
    {
        CoreWebView2Environment.SetLoaderDllFolderPath(Runtime);
        Application.Run(new GameWindow());
    }
    internal static void Report(Exception e)
    {
        string text = "游戏窗口启动失败。\n" + e.Message + "\n\n请保留完整的 runtime 文件夹，并确认本机已有 WebView2 运行时。也可直接打开交付的离线网页。";
        if (Probe) { File.WriteAllText(Path.Combine(Base,"check-error.txt"),text); Environment.ExitCode = 2; }
        else MessageBox.Show(text,"空中圣阁",MessageBoxButtons.OK, MessageBoxIcon.Error);
    }
}

internal sealed class GameWindow : Form
{
    private readonly WebView2 view = new WebView2();
    private Process server;
    private bool full;
    private Rectangle normalBounds;
    private FormWindowState oldState;
    private readonly string origin = "http://127.0.0.1:" + (Entry.Probe ? "41787" : "41773") + "/";
    private bool closing;

    internal GameWindow()
    {
        Text = Entry.Lan ? "空中圣阁：议会纪事  ·  局域网联机" : "空中圣阁：议会纪事";
        BackColor = Color.FromArgb(7,21,36);
        Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        ClientSize = new Size(1366,768);
        MinimumSize = new Size(820,510);
        if (Entry.Probe)
        {
            StartPosition = FormStartPosition.Manual;
            Location = new Point(-12000,-12000);
            ShowInTaskbar = false;
        }
        else
        {
            StartPosition = FormStartPosition.CenterScreen;
            var working = Screen.PrimaryScreen.WorkingArea;
            int width = Math.Min(1760,(int)(working.Width*.9));
            ClientSize = new Size(width, Math.Min((int)(working.Height*.86),width*9/16));
        }
        view.Dock = DockStyle.Fill;
        view.DefaultBackgroundColor = BackColor;
        Controls.Add(view);
        Shown += Begin;
        FormClosing += (s,e) => { closing = true; };
        FormClosed += (s,e) =>
        {
            view.Dispose();
            if (server != null)
            {
                try { if (!server.HasExited) { server.StandardInput.Close(); server.WaitForExit(2500); } }
                catch (InvalidOperationException) {}
                server.Dispose();
            }
        };
    }
    private void FullScreen()
    {
        if (!full)
        {
            oldState=WindowState;
            normalBounds=WindowState==FormWindowState.Normal ? Bounds : RestoreBounds;
            var screen = Screen.FromControl(this);
            WindowState=FormWindowState.Normal;
            FormBorderStyle=FormBorderStyle.None;
            Bounds=screen.Bounds;
        }
        else
        {
            FormBorderStyle=FormBorderStyle.Sizable;
            Bounds=normalBounds;
            WindowState=oldState;
        }
        full=!full;
    }
    private async void Begin(object sender, EventArgs evt)
    {
        try
        {
            var info=new ProcessStartInfo(Path.Combine(Entry.Runtime,"node.exe"),
                 "game-server.mjs --parent" + (Entry.Lan ? " --lan" : ""));
            info.WorkingDirectory=Entry.Runtime;
            info.CreateNoWindow=true;
            info.UseShellExecute=false;
            info.RedirectStandardOutput=true;
            info.RedirectStandardInput=true;
            info.RedirectStandardError=true;
            info.EnvironmentVariables["SKY_PORT"]=Entry.Probe?"41787":"41773";
            info.EnvironmentVariables.Remove("NODE_OPTIONS");
            server=Process.Start(info);
            var line=server.StandardOutput.ReadLineAsync();
            if (await Task.WhenAny(line,Task.Delay(14000))!=line || string.IsNullOrEmpty(await line))
                throw new Exception("本机房间端口无法启动。请先关闭已经打开的另一个游戏窗口。");
            if (closing) return;
            var store=Entry.Probe?Path.Combine(Entry.Base,"check-profile",Guid.NewGuid().ToString("N")):Path.Combine(
                 Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"AetherCourt","WebView");
            var env=await CoreWebView2Environment.CreateAsync(null,store);
            if(closing)return;
            await view.EnsureCoreWebView2Async(env);
            var web=view.CoreWebView2;
            web.Settings.AreDefaultContextMenusEnabled=false;
            web.Settings.IsStatusBarEnabled=false;
            web.Settings.AreDevToolsEnabled=false;
            web.Settings.IsZoomControlEnabled=false;
            web.Settings.IsPasswordAutosaveEnabled=false;
            web.Settings.IsGeneralAutofillEnabled=false;
            web.NewWindowRequested+=(s,a)=>a.Handled=true;
            web.PermissionRequested+=(s,a)=>a.State=CoreWebView2PermissionState.Deny;
            web.NavigationStarting+=(s,a)=>{if(!a.Uri.StartsWith(origin,StringComparison.Ordinal))a.Cancel=true;};
            web.WebMessageReceived+=(s,a)=>{
                if (a.Source.StartsWith(origin,StringComparison.Ordinal) && a.WebMessageAsJson=="\"fullscreen\"") FullScreen();
            };
            if(Entry.Probe)web.NavigationCompleted+=Check;
            web.Navigate(origin+(Entry.Lan?"?page=online":""));
        }
        catch(Exception ex) { if(!closing){Entry.Report(ex);Close();} }
    }
    // 自检使用独立资料夹和回环端口，不读取或写入玩家进度。
    private async void Check(object sender, CoreWebView2NavigationCompletedEventArgs a)
    {
        try
        {
            var web=view.CoreWebView2;
            web.NavigationCompleted-=Check;
            if(!a.IsSuccess)throw new Exception("本地页面加载失败。");
            await Task.Delay(1500);
            using (var file=File.Create(Path.Combine(Entry.Base,"check-title.png")))
                await web.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,file);
            string result=await web.ExecuteScriptAsync(
                "document.querySelector('[data-go=hub]').click(); document.querySelector('.hall')!==null");
            if (result!="true")throw new Exception("标题到大厅的导航检查失败。");
            await Task.Delay(2400);
            using (var file=File.Create(Path.Combine(Entry.Base,"check-hall.png")))
                await web.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,file);
            var data=await web.ExecuteScriptAsync(
                "JSON.stringify([document.title,document.body.dataset.page,document.querySelector('#scene').dataset.model,document.querySelector('.hall-hero').innerText])");
            var checkModel=await web.ExecuteScriptAsync(
                "document.querySelector('#scene').dataset.model==='0' && document.body.dataset.page==='hub'");
            if (checkModel!="true")throw new Exception("大厅三维模型未能正常启动。");
            await web.ExecuteScriptAsync(
                "document.querySelector('[data-go=story]').click()");
            await Task.Delay(1300);
            using(var file=File.Create(Path.Combine(Entry.Base,"check-story.png")))
                await web.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,file);
            var storyReady=await web.ExecuteScriptAsync(
                "document.body.dataset.page==='story' && !!document.querySelector('[data-act=st-next]')");
            if (storyReady!="true")throw new Exception("序章导航未就绪。");
            await web.ExecuteScriptAsync(
                "document.querySelector('[data-act=st-next]').click();document.querySelector('[data-go=hub]').click();document.querySelector('[data-go=saves]').click()");
            await Task.Delay(850);
            await web.ExecuteScriptAsync("document.querySelector('[data-act=write]').click()");
            await Task.Delay(900);
            var saved=await web.ExecuteScriptAsync(
                "!!document.querySelector('[data-act=read]') && !!localStorage.getItem('aethercourt/v1/auto')");
            if(saved!="true")throw new Exception("未能在测试目录写入手记。");
            string exportPath=Path.Combine(Entry.Base,"check-export-"+Guid.NewGuid().ToString("N")+".json");
            web.DownloadStarting+=(s,e)=>{
                e.Handled=true;
                if(!e.DownloadOperation.Uri.StartsWith("blob:"+origin,StringComparison.Ordinal))
                {
                    e.Cancel=true;
                    return;
                }
                e.ResultFilePath=exportPath;
            };
            await web.ExecuteScriptAsync("document.querySelector('[data-act=export]').click()");
            for(int i=0;i<50&&!File.Exists(exportPath);i++) await Task.Delay(100);
            if(!File.Exists(exportPath)||!File.ReadAllText(exportPath).Contains("\"story\""))
                throw new Exception("进度未能导出为 JSON。");
            await web.ExecuteScriptAsync(
                "document.querySelector('[data-go=hub]').click();document.querySelector('[data-go=cast]').click();" +
                "document.querySelectorAll('[data-act=person]')[4].click();document.querySelector('[data-act=showcase]').click();");
            await Task.Delay(1100);
            await web.ExecuteScriptAsync(
                "(function(){let t=document.querySelector('.venue-time');t.value=4.84;t.dispatchEvent(new Event('input',{bubbles:true}))})()");
            var watching="false";
            for(int i=0;i<45&&watching!="true";i++)
            {
                await Task.Delay(100);
                watching=await web.ExecuteScriptAsync(
                    "(function(){const d=document.querySelector('#scene').dataset;return d.model==='4' && d.edition==='cast' && d.cut==='1' && d.face==='smile'})()");
            }
            if(watching!="true")throw new Exception("人物演出未进入指定近景。");
            await Task.Delay(320);
            using(var file=File.Create(Path.Combine(Entry.Base,"check-play.png")))
                await web.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,file);
            File.WriteAllText(Path.Combine(Entry.Base,"check-ok.txt"),data+Environment.NewLine+"story + save + JSON + theatre = "+watching);
        }
        catch(Exception ex){Entry.Report(ex);}
        finally {Close();}
    }
}
