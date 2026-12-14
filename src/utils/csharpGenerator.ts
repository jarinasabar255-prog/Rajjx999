import {
  PanelFeaturesState,
  PanelStyleConfig,
  THEME_PRESETS,
} from '../types/panel';

export interface CSharpFileArtifact {
  id: string;
  filename: string;
  language: 'csharp' | 'xml';
  summary: string;
  code: string;
}

function hexToRgbTuple(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

export function generateWinFormsFiles(
  style: PanelStyleConfig,
  features: PanelFeaturesState
): CSharpFileArtifact[] {
  const theme = THEME_PRESETS[style.themeId];
  const primaryRgb = hexToRgbTuple(theme.primary);
  const secondaryRgb = hexToRgbTuple(theme.secondary);
  const surfaceRgb = hexToRgbTuple(theme.surfaceBg);
  const cardRgb = hexToRgbTuple(theme.cardBg);

  const neonControlsCode = `using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;

namespace NeonPanelUI.Controls
{
    public static class ThemePalette
    {
        public static readonly Color Surface = Color.FromArgb(${surfaceRgb});
        public static readonly Color Card = Color.FromArgb(${cardRgb});
        public static readonly Color Primary = Color.FromArgb(${primaryRgb});
        public static readonly Color Secondary = Color.FromArgb(${secondaryRgb});
        public static readonly Color BorderMuted = Color.FromArgb(42, 52, 82);
        public static readonly Color TextPrimary = Color.FromArgb(248, 250, 252);
        public static readonly Color TextMuted = Color.FromArgb(148, 163, 184);

        public static GraphicsPath CreateRoundedRect(Rectangle bounds, int radius)
        {
            var path = new GraphicsPath();
            int diameter = Math.Max(2, radius * 2);
            var arc = new Rectangle(bounds.Location, new Size(diameter, diameter));
            path.AddArc(arc, 180, 90);
            arc.X = bounds.Right - diameter;
            path.AddArc(arc, 270, 90);
            arc.Y = bounds.Bottom - diameter;
            path.AddArc(arc, 0, 90);
            arc.X = bounds.Left;
            path.AddArc(arc, 90, 90);
            path.CloseFigure();
            return path;
        }
    }

    public class NeonToggleSwitch : CheckBox
    {
        public bool ShowOnOffLabel { get; set; } = false;

        public NeonToggleSwitch()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer, true);
            AutoSize = false;
            Size = new Size(56, 28);
            Cursor = Cursors.Hand;
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            e.Graphics.SmoothingMode = SmoothingMode.AntiAlias;
            e.Graphics.Clear(Parent?.BackColor ?? ThemePalette.Card);

            var trackRect = new Rectangle(1, 1, Width - 3, Height - 3);
            using (var trackPath = ThemePalette.CreateRoundedRect(trackRect, trackRect.Height / 2))
            {
                if (Checked)
                {
                    using var brush = new LinearGradientBrush(trackRect, ThemePalette.Secondary, ThemePalette.Primary, 0f);
                    e.Graphics.FillPath(brush, trackPath);
                }
                else
                {
                    using var offBrush = new SolidBrush(Color.FromArgb(26, 32, 53));
                    e.Graphics.FillPath(offBrush, trackPath);
                    using var borderPen = new Pen(ThemePalette.BorderMuted, 1f);
                    e.Graphics.DrawPath(borderPen, trackPath);
                }
            }

            if (ShowOnOffLabel)
            {
                string label = Checked ? "ON" : "OFF";
                using var font = new Font("Segoe UI", 7.5f, FontStyle.Bold);
                using var textBrush = new SolidBrush(Checked ? Color.White : ThemePalette.TextMuted);
                float textX = Checked ? 8f : Width - 28f;
                float textY = (Height - font.Height) / 2f;
                e.Graphics.DrawString(label, font, textBrush, textX, textY);
            }

            int knobSize = Height - 8;
            int knobX = Checked ? Width - knobSize - 4 : 4;
            var knobRect = new Rectangle(knobX, 4, knobSize, knobSize);
            using var knobBrush = new SolidBrush(Color.White);
            e.Graphics.FillEllipse(knobBrush, knobRect);
        }
    }

    public class NeonCheckBox : CheckBox
    {
        public NeonCheckBox()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer, true);
            AutoSize = false;
            Size = new Size(190, 38);
            Font = new Font("Segoe UI", 9.5f, FontStyle.Medium);
            Cursor = Cursors.Hand;
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            e.Graphics.SmoothingMode = SmoothingMode.AntiAlias;
            e.Graphics.Clear(Parent?.BackColor ?? ThemePalette.Card);

            var cardRect = new Rectangle(0, 0, Width - 1, Height - 1);
            using (var cardPath = ThemePalette.CreateRoundedRect(cardRect, 10))
            using (var bgBrush = new SolidBrush(Checked ? Color.FromArgb(24, 30, 50) : ThemePalette.Card))
            using (var borderPen = new Pen(Checked ? ThemePalette.Primary : ThemePalette.BorderMuted, 1f))
            {
                e.Graphics.FillPath(bgBrush, cardPath);
                e.Graphics.DrawPath(borderPen, cardPath);
            }

            var boxRect = new Rectangle(11, (Height - 18) / 2, 18, 18);
            using (var boxPath = ThemePalette.CreateRoundedRect(boxRect, 5))
            {
                if (Checked)
                {
                    using var fillBrush = new SolidBrush(ThemePalette.Primary);
                    e.Graphics.FillPath(fillBrush, boxPath);
                    using var checkPen = new Pen(Color.White, 2f) { StartCap = LineCap.Round, EndCap = LineCap.Round };
                    e.Graphics.DrawLines(checkPen, new[]
                    {
                        new Point(boxRect.X + 4, boxRect.Y + 9),
                        new Point(boxRect.X + 8, boxRect.Y + 13),
                        new Point(boxRect.X + 14, boxRect.Y + 5)
                    });
                }
                else
                {
                    using var emptyBrush = new SolidBrush(Color.FromArgb(11, 15, 29));
                    using var emptyPen = new Pen(ThemePalette.BorderMuted, 1.2f);
                    e.Graphics.FillPath(emptyBrush, boxPath);
                    e.Graphics.DrawPath(emptyPen, boxPath);
                }
            }

            var textRect = new Rectangle(38, 0, Width - 44, Height);
            TextRenderer.DrawText(
                e.Graphics,
                Text,
                Font,
                textRect,
                Checked ? ThemePalette.TextPrimary : ThemePalette.TextMuted,
                TextFormatFlags.VerticalCenter | TextFormatFlags.Left | TextFormatFlags.EndEllipsis
            );
        }
    }

    public class NeonSlider : Control
    {
        private int _minimum = 0;
        private int _maximum = 100;
        private int _value = 50;
        private bool _dragging;

        public event EventHandler? ValueChanged;

        public int Minimum { get => _minimum; set { _minimum = value; Invalidate(); } }
        public int Maximum { get => _maximum; set { _maximum = value; Invalidate(); } }
        public string UnitSuffix { get; set; } = "";
        public string Title { get; set; } = "Slider";

        public int Value
        {
            get => _value;
            set
            {
                int clamped = Math.Max(_minimum, Math.Min(_maximum, value));
                if (_value != clamped)
                {
                    _value = clamped;
                    ValueChanged?.Invoke(this, EventArgs.Empty);
                    Invalidate();
                }
            }
        }

        public NeonSlider()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer, true);
            Size = new Size(396, 56);
            Cursor = Cursors.Hand;
        }

        private void UpdateValueFromX(int mouseX)
        {
            int trackLeft = 14;
            int trackWidth = Width - 28;
            float ratio = Math.Max(0f, Math.Min(1f, (mouseX - trackLeft) / (float)trackWidth));
            Value = _minimum + (int)Math.Round(ratio * (_maximum - _minimum));
        }

        protected override void OnMouseDown(MouseEventArgs e) { _dragging = true; UpdateValueFromX(e.X); base.OnMouseDown(e); }
        protected override void OnMouseMove(MouseEventArgs e) { if (_dragging) UpdateValueFromX(e.X); base.OnMouseMove(e); }
        protected override void OnMouseUp(MouseEventArgs e) { _dragging = false; base.OnMouseUp(e); }

        protected override void OnPaint(PaintEventArgs e)
        {
            e.Graphics.SmoothingMode = SmoothingMode.AntiAlias;
            e.Graphics.Clear(Parent?.BackColor ?? ThemePalette.Surface);

            var cardRect = new Rectangle(0, 0, Width - 1, Height - 1);
            using (var cardPath = ThemePalette.CreateRoundedRect(cardRect, 10))
            using (var cardBrush = new SolidBrush(ThemePalette.Card))
            using (var borderPen = new Pen(ThemePalette.BorderMuted, 1f))
            {
                e.Graphics.FillPath(cardBrush, cardPath);
                e.Graphics.DrawPath(borderPen, cardPath);
            }

            using var titleFont = new Font("Segoe UI", 9.5f, FontStyle.Medium);
            using var valueFont = new Font("Consolas", 9f, FontStyle.Bold);
            TextRenderer.DrawText(e.Graphics, Title, titleFont, new Point(12, 8), ThemePalette.TextPrimary);
            TextRenderer.DrawText(
                e.Graphics,
                $"{_value}{UnitSuffix}",
                valueFont,
                new Rectangle(Width - 90, 8, 76, 18),
                ThemePalette.Secondary,
                TextFormatFlags.Right
            );

            int trackY = 38;
            int trackLeft = 14;
            int trackWidth = Width - 28;
            var trackRect = new Rectangle(trackLeft, trackY, trackWidth, 6);
            using (var trackPath = ThemePalette.CreateRoundedRect(trackRect, 3))
            using (var trackBrush = new SolidBrush(Color.FromArgb(30, 37, 61)))
                e.Graphics.FillPath(trackBrush, trackPath);

            float pct = (_maximum > _minimum) ? (_value - _minimum) / (float)(_maximum - _minimum) : 0f;
            int fillW = Math.Max(6, (int)(trackWidth * pct));
            var fillRect = new Rectangle(trackLeft, trackY, fillW, 6);
            using (var fillPath = ThemePalette.CreateRoundedRect(fillRect, 3))
            using (var fillBrush = new LinearGradientBrush(fillRect, ThemePalette.Secondary, ThemePalette.Primary, 0f))
                e.Graphics.FillPath(fillBrush, fillPath);

            int thumbX = trackLeft + (int)(trackWidth * pct) - 7;
            var thumbRect = new Rectangle(thumbX, trackY - 4, 14, 14);
            using var thumbBrush = new SolidBrush(Color.White);
            using var thumbPen = new Pen(ThemePalette.Primary, 2f);
            e.Graphics.FillEllipse(thumbBrush, thumbRect);
            e.Graphics.DrawEllipse(thumbPen, thumbRect);
        }
    }
}`;

  const mainFormCode = `using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Runtime.InteropServices;
using System.Windows.Forms;
using NeonPanelUI.Controls;

namespace NeonPanelUI
{
    public class MainPanelForm : Form
    {
        private readonly Panel _tabViewport = new();
        private readonly Panel _aimPage = new();
        private readonly Panel _visualsPage = new();
        private readonly Panel _brutalPage = new();

        private Button _btnAim = new();
        private Button _btnVisuals = new();
        private Button _btnBrutal = new();

        [DllImport("user32.dll")]
        private static extern bool ReleaseCapture();

        [DllImport("user32.dll")]
        private static extern int SendMessage(IntPtr hWnd, int msg, int wParam, int lParam);

        public MainPanelForm()
        {
            FormBorderStyle = FormBorderStyle.None;
            StartPosition = FormStartPosition.CenterScreen;
            Size = new Size(440, 590);
            BackColor = ThemePalette.Surface;
            DoubleBuffered = true;

            BuildHeader();
            BuildTabs();
            BuildPages();
            BuildFooter();
            SwitchTab("aim");
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            base.OnPaint(e);
            e.Graphics.SmoothingMode = SmoothingMode.AntiAlias;
            var outer = new Rectangle(0, 0, Width - 1, Height - 1);
            using var path = ThemePalette.CreateRoundedRect(outer, ${style.cornerRadius});
            Region = new Region(path);

            using var pen = new Pen(ThemePalette.Primary, 1.5f);
            e.Graphics.DrawPath(pen, path);
        }

        private void DragForm(object? sender, MouseEventArgs e)
        {
            if (e.Button == MouseButtons.Left)
            {
                ReleaseCapture();
                SendMessage(Handle, 0xA1, 0x2, 0);
            }
        }

        private void BuildHeader()
        {
            var header = new Panel { Dock = DockStyle.Top, Height = 68, BackColor = Color.Transparent };
            header.MouseDown += DragForm;

            var title = new Label
            {
                Text = "${style.brandPrefix} ${style.brandHighlight}",
                Font = new Font("Segoe UI", 14f, FontStyle.Bold | FontStyle.Italic),
                ForeColor = ThemePalette.TextPrimary,
                Location = new Point(20, 12),
                AutoSize = true
            };
            title.MouseDown += DragForm;

            var subtitle = new Label
            {
                Text = "${style.subtitle}",
                Font = new Font("Segoe UI", 8.5f),
                ForeColor = ThemePalette.TextMuted,
                Location = new Point(21, 40),
                AutoSize = true
            };

            var btnMin = CreateChromeButton("—", new Point(Width - 78, 16), () => WindowState = FormWindowState.Minimized);
            var btnClose = CreateChromeButton("✕", new Point(Width - 42, 16), Close);

            header.Controls.AddRange(new Control[] { title, subtitle, btnMin, btnClose });
            Controls.Add(header);
        }

        private Button CreateChromeButton(string symbol, Point loc, Action onClick)
        {
            var btn = new Button
            {
                Text = symbol,
                Size = new Size(30, 30),
                Location = loc,
                FlatStyle = FlatStyle.Flat,
                BackColor = Color.FromArgb(20, 25, 44),
                ForeColor = ThemePalette.TextMuted,
                Cursor = Cursors.Hand
            };
            btn.FlatAppearance.BorderColor = ThemePalette.BorderMuted;
            btn.Click += (_, _) => onClick();
            return btn;
        }

        private void BuildTabs()
        {
            var tabBar = new Panel { Location = new Point(20, 74), Size = new Size(400, 42), BackColor = Color.FromArgb(12, 16, 32) };
            _btnAim = CreateTabButton("Aim", 4, () => SwitchTab("aim"));
            _btnVisuals = CreateTabButton("Visuals", 136, () => SwitchTab("visuals"));
            _btnBrutal = CreateTabButton("Brutal", 268, () => SwitchTab("brutal"));
            tabBar.Controls.AddRange(new Control[] { _btnAim, _btnVisuals, _btnBrutal });
            Controls.Add(tabBar);
        }

        private Button CreateTabButton(string text, int x, Action onClick)
        {
            var btn = new Button
            {
                Text = text,
                Location = new Point(x, 4),
                Size = new Size(128, 34),
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 9.5f, FontStyle.SemiBold),
                Cursor = Cursors.Hand
            };
            btn.FlatAppearance.BorderSize = 1;
            btn.Click += (_, _) => onClick();
            return btn;
        }

        private void SwitchTab(string key)
        {
            _aimPage.Visible = key == "aim";
            _visualsPage.Visible = key == "visuals";
            _brutalPage.Visible = key == "brutal";

            StyleTab(_btnAim, key == "aim");
            StyleTab(_btnVisuals, key == "visuals");
            StyleTab(_btnBrutal, key == "brutal");
        }

        private void StyleTab(Button btn, bool active)
        {
            btn.BackColor = active ? Color.FromArgb(40, 32, 74) : Color.Transparent;
            btn.ForeColor = active ? Color.White : ThemePalette.TextMuted;
            btn.FlatAppearance.BorderColor = active ? ThemePalette.Primary : Color.Transparent;
        }

        private void BuildPages()
        {
            _tabViewport.Location = new Point(20, 128);
            _tabViewport.Size = new Size(400, 380);
            _tabViewport.BackColor = Color.Transparent;
            Controls.Add(_tabViewport);

            foreach (var p in new[] { _aimPage, _visualsPage, _brutalPage })
            {
                p.Dock = DockStyle.Fill;
                p.BackColor = Color.Transparent;
                _tabViewport.Controls.Add(p);
            }

            // Aim Tab Controls
            _aimPage.Controls.Add(CreateToggleRow("Aimbot Master", "Enable / Disable Aim UI", ${features.aimbotMaster ? 'true' : 'false'}, 0));
            _aimPage.Controls.Add(CreateToggleRow("Hook ADB", "Bridge connection toggle", ${features.hookAdb ? 'true' : 'false'}, 66));
            _aimPage.Controls.Add(new NeonCheckBox { Text = "No Recoil", Checked = ${features.noRecoil ? 'true' : 'false'}, Location = new Point(0, 134), Size = new Size(194, 40) });
            _aimPage.Controls.Add(new NeonCheckBox { Text = "No Reload", Checked = ${features.noReload ? 'true' : 'false'}, Location = new Point(204, 134), Size = new Size(194, 40) });
            _aimPage.Controls.Add(new NeonCheckBox { Text = "Ignore Knock", Checked = ${features.ignoreKnock ? 'true' : 'false'}, Location = new Point(0, 184), Size = new Size(398, 40) });
            _aimPage.Controls.Add(new NeonSlider { Title = "Aim FOV", Minimum = 10, Maximum = 360, Value = ${features.aimFov}, UnitSuffix = "°", Location = new Point(0, 236) });

            // Visuals (ESP) Tab Controls
            string[] espChecks = { "ESP Line", "ESP Box", "ESP Fill Box", "ESP Name", "ESP Health", "ESP Skeleton" };
            bool[] espValues = { ${features.espLine}, ${features.espBox}, ${features.espFillBox}, ${features.espName}, ${features.espHealth}, ${features.espSkeleton} };
            for (int i = 0; i < espChecks.Length; i++)
            {
                int col = i % 2;
                int row = i / 2;
                _visualsPage.Controls.Add(new NeonCheckBox
                {
                    Text = espChecks[i],
                    Checked = espValues[i],
                    Location = new Point(col * 204, row * 48),
                    Size = new Size(194, 40)
                });
            }
            _visualsPage.Controls.Add(CreateToggleRow("ESP Mini Map", "Radar overlay switch", ${features.espMiniMap ? 'true' : 'false'}, 156));
            _visualsPage.Controls.Add(CreateToggleRow("Streamer Mode", "Capture privacy mask", ${features.streamerMode ? 'true' : 'false'}, 222));

            // Brutal Tab Controls
            _brutalPage.Controls.Add(CreateToggleRow("Spinbot", "Rotation override UI", ${features.spinbotEnabled ? 'true' : 'false'}, 0));
            _brutalPage.Controls.Add(new NeonSlider { Title = "Spinbot Speed", Minimum = 0, Maximum = 100, Value = ${features.spinbotSpeed}, UnitSuffix = "%", Location = new Point(0, 64) });
            _brutalPage.Controls.Add(CreateToggleRow("Fly Hack", "Elevation UI switch", ${features.flyHack ? 'true' : 'false'}, 130));
            _brutalPage.Controls.Add(CreateToggleRow("Enemy Pull", "Magnetize UI switch", ${features.enemyPull ? 'true' : 'false'}, 196));
            _brutalPage.Controls.Add(CreateToggleRow("Fast Fire", "Fire cadence multiplier", ${features.fastFireEnabled ? 'true' : 'false'}, 262));
            _brutalPage.Controls.Add(new NeonSlider { Title = "Fire Rate", Minimum = 1, Maximum = 5, Value = ${Math.round(features.fastFireRate)}, UnitSuffix = "x", Location = new Point(0, 326) });
        }

        private Panel CreateToggleRow(string title, string desc, bool initialState, int y)
        {
            var row = new Panel
            {
                Location = new Point(0, y),
                Size = new Size(398, 56),
                BackColor = ThemePalette.Card
            };
            row.Controls.Add(new Label
            {
                Text = title,
                Font = new Font("Segoe UI", 9.5f, FontStyle.Bold),
                ForeColor = ThemePalette.TextPrimary,
                Location = new Point(12, 9),
                AutoSize = true
            });
            row.Controls.Add(new Label
            {
                Text = desc,
                Font = new Font("Segoe UI", 8f),
                ForeColor = ThemePalette.TextMuted,
                Location = new Point(12, 30),
                AutoSize = true
            });
            row.Controls.Add(new NeonToggleSwitch
            {
                Checked = initialState,
                ShowOnOffLabel = true,
                Location = new Point(328, 14)
            });
            return row;
        }

        private void BuildFooter()
        {
            var btnApply = new Button
            {
                Text = "Apply UI",
                Location = new Point(20, 524),
                Size = new Size(400, 44),
                FlatStyle = FlatStyle.Flat,
                BackColor = ThemePalette.Primary,
                ForeColor = Color.White,
                Font = new Font("Segoe UI", 10f, FontStyle.Bold),
                Cursor = Cursors.Hand
            };
            btnApply.FlatAppearance.BorderSize = 0;
            Controls.Add(btnApply);
        }
    }
}`;

  return [
    {
      id: 'main-form',
      filename: 'MainPanelForm.cs',
      language: 'csharp',
      summary: 'WinForms window chrome, segmented Aim/Visuals/Brutal tabs, and layout dock',
      code: mainFormCode,
    },
    {
      id: 'custom-controls',
      filename: 'NeonControls.cs',
      language: 'csharp',
      summary: 'GDI+ custom NeonToggleSwitch, NeonCheckBox, and NeonSlider controls',
      code: neonControlsCode,
    },
  ];
}

export function generateWpfFiles(
  style: PanelStyleConfig,
  features: PanelFeaturesState
): CSharpFileArtifact[] {
  const theme = THEME_PRESETS[style.themeId];

  const xamlCode = `<Window x:Class="NeonPanelWPF.MainWindow"
        xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="${style.brandPrefix} ${style.brandHighlight}"
        Height="610" Width="450"
        WindowStyle="None" AllowsTransparency="True" Background="Transparent"
        WindowStartupLocation="CenterScreen">

    <Window.Resources>
        <Color x:Key="PrimaryColor">${theme.primary}</Color>
        <Color x:Key="SecondaryColor">${theme.secondary}</Color>
        <SolidColorBrush x:Key="SurfaceBrush" Color="${theme.surfaceBg}"/>
        <SolidColorBrush x:Key="CardBrush" Color="${theme.cardBg}"/>
        <SolidColorBrush x:Key="PrimaryBrush" Color="${theme.primary}"/>
        <SolidColorBrush x:Key="SecondaryBrush" Color="${theme.secondary}"/>

        <!-- Custom Neon ToggleSwitch Template -->
        <Style x:Key="NeonToggleSwitch" TargetType="CheckBox">
            <Setter Property="Cursor" Value="Hand"/>
            <Setter Property="Template">
                <Setter.Value>
                    <ControlTemplate TargetType="CheckBox">
                        <Border x:Name="Track" Width="54" Height="26" CornerRadius="13"
                                Background="#1A2035" BorderBrush="#2D3759" BorderThickness="1">
                            <Grid>
                                <Ellipse x:Name="Knob" Width="20" Height="20" Fill="White"
                                         HorizontalAlignment="Left" Margin="3,0,0,0"/>
                            </Grid>
                        </Border>
                        <ControlTemplate.Triggers>
                            <Trigger Property="IsChecked" Value="True">
                                <Setter TargetName="Track" Property="Background">
                                    <Setter.Value>
                                        <LinearGradientBrush StartPoint="0,0" EndPoint="1,1">
                                            <GradientStop Color="${theme.secondary}" Offset="0"/>
                                            <GradientStop Color="${theme.primary}" Offset="1"/>
                                        </LinearGradientBrush>
                                    </Setter.Value>
                                </Setter>
                                <Setter TargetName="Knob" Property="HorizontalAlignment" Value="Right"/>
                                <Setter TargetName="Knob" Property="Margin" Value="0,0,3,0"/>
                            </Trigger>
                        </ControlTemplate.Triggers>
                    </ControlTemplate>
                </Setter.Value>
            </Setter>
        </Style>

        <!-- Custom Neon CheckBox Card Style -->
        <Style x:Key="NeonCheckBox" TargetType="CheckBox">
            <Setter Property="Foreground" Value="#CBD5E1"/>
            <Setter Property="FontSize" Value="13"/>
            <Setter Property="Cursor" Value="Hand"/>
            <Setter Property="Template">
                <Setter.Value>
                    <ControlTemplate TargetType="CheckBox">
                        <Border x:Name="Card" Background="{StaticResource CardBrush}"
                                BorderBrush="#242C47" BorderThickness="1" CornerRadius="10" Padding="12,9">
                            <StackPanel Orientation="Horizontal">
                                <Border x:Name="Box" Width="18" Height="18" CornerRadius="5"
                                        Background="#0B0F1D" BorderBrush="#475569" BorderThickness="1">
                                    <Path x:Name="Tick" Data="M3,9 L7,13 L14,5" Stroke="White"
                                          StrokeThickness="2" Visibility="Collapsed"/>
                                </Border>
                                <ContentPresenter Margin="10,0,0,0" VerticalAlignment="Center"/>
                            </StackPanel>
                        </Border>
                        <ControlTemplate.Triggers>
                            <Trigger Property="IsChecked" Value="True">
                                <Setter TargetName="Card" Property="BorderBrush" Value="{StaticResource PrimaryBrush}"/>
                                <Setter TargetName="Box" Property="Background" Value="{StaticResource PrimaryBrush}"/>
                                <Setter TargetName="Box" Property="BorderBrush" Value="{StaticResource PrimaryBrush}"/>
                                <Setter TargetName="Tick" Property="Visibility" Value="Visible"/>
                                <Setter Property="Foreground" Value="White"/>
                            </Trigger>
                        </ControlTemplate.Triggers>
                    </ControlTemplate>
                </Setter.Value>
            </Setter>
        </Style>
    </Window.Resources>

    <!-- Outer Neon Border -->
    <Border CornerRadius="${style.cornerRadius}" Padding="1.5">
        <Border.Background>
            <LinearGradientBrush StartPoint="0,0" EndPoint="1,1">
                <GradientStop Color="${theme.secondary}" Offset="0"/>
                <GradientStop Color="${theme.primary}" Offset="1"/>
            </LinearGradientBrush>
        </Border.Background>

        <Border CornerRadius="${Math.max(4, style.cornerRadius - 2)}" Background="{StaticResource SurfaceBrush}" Padding="20">
            <Grid>
                <Grid.RowDefinitions>
                    <RowDefinition Height="Auto"/>
                    <RowDefinition Height="*"/>
                    <RowDefinition Height="Auto"/>
                </Grid.RowDefinitions>

                <!-- Header -->
                <DockPanel Grid.Row="0" Margin="0,0,0,14" MouseLeftButtonDown="Header_MouseDown">
                    <StackPanel>
                        <StackPanel Orientation="Horizontal">
                            <TextBlock Text="${style.brandPrefix} " FontSize="20" FontWeight="Bold" FontStyle="Italic" Foreground="White"/>
                            <TextBlock Text="${style.brandHighlight}" FontSize="20" FontWeight="Bold" FontStyle="Italic" Foreground="{StaticResource PrimaryBrush}"/>
                        </StackPanel>
                        <TextBlock Text="${style.subtitle}" FontSize="11" Foreground="#94A3B8"/>
                    </StackPanel>
                    <StackPanel Orientation="Horizontal" HorizontalAlignment="Right" VerticalAlignment="Top">
                        <Button Content="—" Width="30" Height="30" Click="Minimize_Click" Margin="0,0,6,0"/>
                        <Button Content="✕" Width="30" Height="30" Click="Close_Click"/>
                    </StackPanel>
                </DockPanel>

                <!-- Tabbed Body -->
                <TabControl Grid.Row="1" Background="Transparent" BorderThickness="0">
                    <TabItem Header="Aim">
                        <StackPanel Margin="0,12,0,0">
                            <DockPanel Margin="0,0,0,10">
                                <TextBlock Text="Aimbot Master" Foreground="White" FontWeight="SemiBold" VerticalAlignment="Center"/>
                                <CheckBox Style="{StaticResource NeonToggleSwitch}" IsChecked="${features.aimbotMaster ? 'True' : 'False'}" HorizontalAlignment="Right"/>
                            </DockPanel>
                            <DockPanel Margin="0,0,0,10">
                                <TextBlock Text="Hook ADB" Foreground="White" FontWeight="SemiBold" VerticalAlignment="Center"/>
                                <CheckBox Style="{StaticResource NeonToggleSwitch}" IsChecked="${features.hookAdb ? 'True' : 'False'}" HorizontalAlignment="Right"/>
                            </DockPanel>
                            <UniformGrid Columns="2" Margin="0,0,0,8">
                                <CheckBox Style="{StaticResource NeonCheckBox}" Content="No Recoil" IsChecked="${features.noRecoil ? 'True' : 'False'}" Margin="0,0,4,8"/>
                                <CheckBox Style="{StaticResource NeonCheckBox}" Content="No Reload" IsChecked="${features.noReload ? 'True' : 'False'}" Margin="4,0,0,8"/>
                            </UniformGrid>
                            <CheckBox Style="{StaticResource NeonCheckBox}" Content="Ignore Knock" IsChecked="${features.ignoreKnock ? 'True' : 'False'}" Margin="0,0,0,10"/>
                            <TextBlock Text="Aim FOV (${features.aimFov}°)" Foreground="#E2E8F0" Margin="0,0,0,6"/>
                            <Slider Minimum="10" Maximum="360" Value="${features.aimFov}"/>
                        </StackPanel>
                    </TabItem>

                    <TabItem Header="Visuals">
                        <StackPanel Margin="0,12,0,0">
                            <UniformGrid Columns="2">
                                <CheckBox Style="{StaticResource NeonCheckBox}" Content="ESP Line" IsChecked="${features.espLine ? 'True' : 'False'}" Margin="0,0,4,8"/>
                                <CheckBox Style="{StaticResource NeonCheckBox}" Content="ESP Box" IsChecked="${features.espBox ? 'True' : 'False'}" Margin="4,0,0,8"/>
                                <CheckBox Style="{StaticResource NeonCheckBox}" Content="ESP Fill Box" IsChecked="${features.espFillBox ? 'True' : 'False'}" Margin="0,0,4,8"/>
                                <CheckBox Style="{StaticResource NeonCheckBox}" Content="ESP Name" IsChecked="${features.espName ? 'True' : 'False'}" Margin="4,0,0,8"/>
                                <CheckBox Style="{StaticResource NeonCheckBox}" Content="ESP Health" IsChecked="${features.espHealth ? 'True' : 'False'}" Margin="0,0,4,8"/>
                                <CheckBox Style="{StaticResource NeonCheckBox}" Content="ESP Skeleton" IsChecked="${features.espSkeleton ? 'True' : 'False'}" Margin="4,0,0,8"/>
                            </UniformGrid>
                            <DockPanel Margin="0,8,0,8">
                                <TextBlock Text="ESP Mini Map" Foreground="White" VerticalAlignment="Center"/>
                                <CheckBox Style="{StaticResource NeonToggleSwitch}" IsChecked="${features.espMiniMap ? 'True' : 'False'}" HorizontalAlignment="Right"/>
                            </DockPanel>
                            <DockPanel>
                                <TextBlock Text="Streamer Mode" Foreground="White" VerticalAlignment="Center"/>
                                <CheckBox Style="{StaticResource NeonToggleSwitch}" IsChecked="${features.streamerMode ? 'True' : 'False'}" HorizontalAlignment="Right"/>
                            </DockPanel>
                        </StackPanel>
                    </TabItem>

                    <TabItem Header="Brutal">
                        <StackPanel Margin="0,12,0,0">
                            <DockPanel Margin="0,0,0,6">
                                <TextBlock Text="Spinbot" Foreground="White" VerticalAlignment="Center"/>
                                <CheckBox Style="{StaticResource NeonToggleSwitch}" IsChecked="${features.spinbotEnabled ? 'True' : 'False'}" HorizontalAlignment="Right"/>
                            </DockPanel>
                            <Slider Minimum="0" Maximum="100" Value="${features.spinbotSpeed}" Margin="0,0,0,12"/>
                            <DockPanel Margin="0,0,0,10">
                                <TextBlock Text="Fly Hack" Foreground="White" VerticalAlignment="Center"/>
                                <CheckBox Style="{StaticResource NeonToggleSwitch}" IsChecked="${features.flyHack ? 'True' : 'False'}" HorizontalAlignment="Right"/>
                            </DockPanel>
                            <DockPanel Margin="0,0,0,10">
                                <TextBlock Text="Enemy Pull" Foreground="White" VerticalAlignment="Center"/>
                                <CheckBox Style="{StaticResource NeonToggleSwitch}" IsChecked="${features.enemyPull ? 'True' : 'False'}" HorizontalAlignment="Right"/>
                            </DockPanel>
                            <DockPanel Margin="0,0,0,6">
                                <TextBlock Text="Fast Fire" Foreground="White" VerticalAlignment="Center"/>
                                <CheckBox Style="{StaticResource NeonToggleSwitch}" IsChecked="${features.fastFireEnabled ? 'True' : 'False'}" HorizontalAlignment="Right"/>
                            </DockPanel>
                            <Slider Minimum="1" Maximum="5" Value="${features.fastFireRate}"/>
                        </StackPanel>
                    </TabItem>
                </TabControl>

                <!-- Footer CTA -->
                <Button Grid.Row="2" Content="Apply UI" Height="42" Margin="0,14,0,0"
                        Foreground="White" FontWeight="Bold" BorderThickness="0">
                    <Button.Background>
                        <LinearGradientBrush StartPoint="0,0" EndPoint="1,0">
                            <GradientStop Color="${theme.secondary}" Offset="0"/>
                            <GradientStop Color="${theme.primary}" Offset="1"/>
                        </LinearGradientBrush>
                    </Button.Background>
                </Button>
            </Grid>
        </Border>
    </Border>
</Window>`;

  const codeBehind = `using System.Windows;
using System.Windows.Input;

namespace NeonPanelWPF
{
    public partial class MainWindow : Window
    {
        public MainWindow()
        {
            InitializeComponent();
        }

        private void Header_MouseDown(object sender, MouseButtonEventArgs e)
        {
            if (e.LeftButton == MouseButtonState.Pressed)
                DragMove();
        }

        private void Minimize_Click(object sender, RoutedEventArgs e)
        {
            WindowState = WindowState.Minimized;
        }

        private void Close_Click(object sender, RoutedEventArgs e)
        {
            Close();
        }
    }
}`;

  return [
    {
      id: 'wpf-xaml',
      filename: 'MainWindow.xaml',
      language: 'xml',
      summary: 'WPF dark-neon ControlTemplates for ToggleSwitch, CheckBox cards, Sliders & Tabs',
      code: xamlCode,
    },
    {
      id: 'wpf-cs',
      filename: 'MainWindow.xaml.cs',
      language: 'csharp',
      summary: 'Borderless drag-move & window chrome handlers for WPF',
      code: codeBehind,
    },
  ];
}
