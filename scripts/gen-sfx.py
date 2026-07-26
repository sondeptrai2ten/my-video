#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
gen-sfx.py — Tổng hợp bộ SFX cho video "Làm Tổ" (Remotion).

Python thuần: chỉ dùng module chuẩn `wave` + `math`. Không thư viện ngoài.
Xuất: WAV mono 48kHz 16-bit vào ./public/audio/ (chạy từ gốc project).

Tên file là HỢP ĐỒNG với code video — muốn thay SFX chất lượng cao hơn,
chỉ cần đè file cùng tên, không sửa spec/code.

Chạy:  python3 scripts/gen-sfx.py
"""

import math
import os
import wave

FS = 48000          # sample rate (Hz)
PEAK = 0.7079       # -3 dBFS
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "audio")


# ---------------------------------------------------------------- tiện ích

class Lcg:
    """PRNG tất định (LCG) — kết quả tái lập 100% giữa các lần chạy."""

    def __init__(self, seed=20260726):
        self.state = seed

    def white(self):
        """Trả về nhiễu trắng trong [-1, 1)."""
        self.state = (1103515245 * self.state + 12345) % (1 << 31)
        return self.state / float(1 << 30) - 1.0


def one_pole_lp(x, y_prev, fc):
    """Lọc thông thấp 1 cực, cutoff fc (Hz), xử lý từng mẫu."""
    alpha = 1.0 - math.exp(-2.0 * math.pi * fc / FS)
    return y_prev + alpha * (x - y_prev)


def env_exp(t, tau):
    """Decay mũ, hằng số thời gian tau (giây)."""
    return math.exp(-t / tau)


def apply_fades_normalize(samples, fade_ms=4.0, peak=PEAK):
    """Khử DC, fade tuyến tính 2 đầu chống click, chuẩn hóa đỉnh về -3dBFS."""
    n = len(samples)
    dc = sum(samples) / n
    samples = [s - dc for s in samples]
    nf = max(1, int(FS * fade_ms / 1000.0))
    for i in range(min(nf, n)):
        g = i / nf
        samples[i] *= g
        samples[n - 1 - i] *= g
    m = max(abs(s) for s in samples) or 1.0
    k = peak / m
    return [s * k for s in samples]


def write_wav(name, samples):
    path = os.path.join(OUT_DIR, name)
    data = bytearray()
    for s in samples:
        v = max(-32768, min(32767, int(round(s * 32767.0))))
        data += v.to_bytes(2, "little", signed=True)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(FS)
        w.writeframes(bytes(data))
    print(f"  {name:12s}  {len(samples) * 1000.0 / FS:6.0f} ms  ->  {os.path.relpath(path)}")


def n_samples(ms):
    return int(FS * ms / 1000.0)


# ---------------------------------------------------------------- các SFX

def gen_whoosh():
    """whoosh.wav 450ms — chuyển cảnh: nhiễu trắng qua lowpass quét
    300→5000→500Hz, biên độ hình sin^1.5 (dâng rồi tan)."""
    N = n_samples(450)
    rng = Lcg(101)
    out, y = [], 0.0
    for i in range(N):
        t = i / N
        if t < 0.55:                       # pha dâng
            fc = 300.0 + (5000.0 - 300.0) * (t / 0.55) ** 1.4
        else:                              # pha tan
            fc = 5000.0 - (5000.0 - 500.0) * ((t - 0.55) / 0.45) ** 0.8
        y = one_pole_lp(rng.white(), y, fc)
        amp = math.sin(math.pi * t) ** 1.5
        out.append(y * amp)
    return out


def gen_ting():
    """ting.wav 600ms — chuông sine 1568Hz + hài 2x/3x, decay nhanh
    (tau 130ms), attack 3ms. Mốc workflow scene 7 & các mốc nhỏ."""
    N = n_samples(600)
    f0 = 1568.0
    partials = [(1.0, 1.0), (2.0, 0.40), (2.99, 0.16)]
    out = []
    for i in range(N):
        t = i / FS
        atk = min(1.0, t / 0.003)
        s = 0.0
        for mult, amp in partials:
            s += amp * math.sin(2 * math.pi * f0 * mult * t) * env_exp(t, 0.130 / mult)
        out.append(s * atk)
    return out


def gen_pop():
    """pop.wav 140ms — sine trượt 850→280Hz decay rất nhanh (tau 40ms)
    + click nhiễu 6ms ở đầu. Dấu chấm than scene 2, icon bật lên."""
    N = n_samples(140)
    rng = Lcg(202)
    out, y, phase = [], 0.0, 0.0
    for i in range(N):
        t = i / FS
        f = 280.0 + (850.0 - 280.0) * math.exp(-t / 0.030)
        phase += 2 * math.pi * f / FS
        s = math.sin(phase) * env_exp(t, 0.040)
        if t < 0.006:
            y = one_pole_lp(rng.white(), y, 4000.0)
            s += 0.5 * y * (1.0 - t / 0.006)
        out.append(s)
    return out


def gen_riser():
    """riser.wav 800ms — sine quét 180→850Hz (+ quãng tám phụ) trộn nhiễu
    lowpass quét lên, biên độ dâng dần, nhả 40ms cuối. Bar chart scene 2."""
    N = n_samples(800)
    rng = Lcg(303)
    out, y, phase = [], 0.0, 0.0
    T = N / FS
    for i in range(N):
        t = i / FS
        u = t / T
        f = 180.0 + (850.0 - 180.0) * u ** 1.3
        phase += 2 * math.pi * f / FS
        tone = math.sin(phase) + 0.3 * math.sin(2 * phase)
        y = one_pole_lp(rng.white(), y, 500.0 + 3000.0 * u)
        amp = u ** 1.6
        rel = min(1.0, (T - t) / 0.040)
        out.append((0.75 * tone + 0.45 * y) * amp * rel)
    return out


def gen_tick():
    """tick.wav 120ms — kim đồng hồ: sine tắt dần 2100Hz (tau 18ms)
    + búng nhiễu 8ms. Đồng hồ scene 4 (phần AI)."""
    N = n_samples(120)
    rng = Lcg(404)
    out, y = [], 0.0
    for i in range(N):
        t = i / FS
        s = math.sin(2 * math.pi * 2100.0 * t) * env_exp(t, 0.018)
        if t < 0.008:
            y = one_pole_lp(rng.white(), y, 6000.0)
            s += 0.6 * y * (1.0 - t / 0.008)
        out.append(s)
    return out


def gen_chime():
    """chime.wav 800ms — hợp âm C5-E5-G5-C6 gõ so le 70ms, decay 260ms,
    ấm và mềm. Logo kết scene 12."""
    N = n_samples(800)
    notes = [(523.25, 0.000, 1.00), (659.255, 0.070, 0.85),
             (783.99, 0.140, 0.75), (1046.5, 0.210, 0.45)]
    out = []
    for i in range(N):
        t = i / FS
        s = 0.0
        for f, onset, amp in notes:
            if t >= onset:
                tt = t - onset
                atk = min(1.0, tt / 0.004)
                s += amp * atk * (math.sin(2 * math.pi * f * tt)
                                  + 0.25 * math.sin(4 * math.pi * f * tt)) * env_exp(tt, 0.260)
        out.append(s)
    return out


def gen_stamp():
    """stamp.wav 180ms — cú đóng ảnh: thump trầm 130→55Hz (tau 70ms)
    + click nhiễu 8ms. Mỗi ảnh phóng sự đập vào khung ở scene 1."""
    N = n_samples(180)
    rng = Lcg(505)
    out, y, phase = [], 0.0, 0.0
    for i in range(N):
        t = i / FS
        f = 55.0 + (130.0 - 55.0) * math.exp(-t / 0.045)
        phase += 2 * math.pi * f / FS
        s = math.sin(phase) * env_exp(t, 0.070)
        if t < 0.008:
            y = one_pole_lp(rng.white(), y, 5000.0)
            s += 0.55 * y * (1.0 - t / 0.008)
        out.append(math.tanh(1.5 * s))
    return out


def gen_popwhine():
    """popwhine.wav 260ms — "pop whine": cú pop nảy (sweep 900->320Hz, tau 40ms)
    + click 6ms, nối đuôi "whine" rít lên (sweep 480->1500Hz u^1.15 + vibrato 6Hz,
    biên độ dâng rồi tan). Dùng cho MỖI LẦN SỰ VẬT XUẤT HIỆN (cột/chip/card/icon)."""
    N = n_samples(260)
    rng = Lcg(909)
    out, y, ph1, ph2 = [], 0.0, 0.0, 0.0
    T = N / FS
    for i in range(N):
        t = i / FS
        fp = 320.0 + (900.0 - 320.0) * math.exp(-t / 0.025)
        ph1 += 2 * math.pi * fp / FS
        pop = math.sin(ph1) * env_exp(t, 0.040)
        if t < 0.006:
            y = one_pole_lp(rng.white(), y, 4500.0)
            pop += 0.5 * y * (1.0 - t / 0.006)
        u = t / T
        fw = 480.0 + (1500.0 - 480.0) * u ** 1.15 + 18.0 * math.sin(2 * math.pi * 6.0 * t)
        ph2 += 2 * math.pi * fw / FS
        wenv = math.sin(math.pi * min(1.0, u * 1.05)) ** 1.3 * env_exp(max(0.0, t - 0.05), 0.16)
        whine = (math.sin(ph2) + 0.18 * math.sin(2 * ph2)) * wenv
        out.append(0.85 * pop + 0.7 * whine)
    return out


def gen_thud():
    """thud.wav 260ms — khối chặn tên trộm (scene 4): trầm 95→42Hz
    (tau 140ms) + thân nhiễu lowpass 300Hz, hơi bão hòa cho chắc."""
    N = n_samples(260)
    rng = Lcg(606)
    out, y, phase = [], 0.0, 0.0
    for i in range(N):
        t = i / FS
        f = 42.0 + (95.0 - 42.0) * math.exp(-t / 0.060)
        phase += 2 * math.pi * f / FS
        s = math.sin(phase) * env_exp(t, 0.140)
        y = one_pole_lp(rng.white(), y, 300.0)
        if t < 0.060:
            s += 0.5 * y * (1.0 - t / 0.060)
        out.append(math.tanh(1.8 * s))
    return out


# ---------------------------------------------------------------- main

SFX = [
    ("whoosh.wav", gen_whoosh),
    ("ting.wav", gen_ting),
    ("pop.wav", gen_pop),
    ("riser.wav", gen_riser),
    ("tick.wav", gen_tick),
    ("chime.wav", gen_chime),
    ("stamp.wav", gen_stamp),
    ("popwhine.wav", gen_popwhine),
    ("thud.wav", gen_thud),
]

if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    print(f"Sinh {len(SFX)} SFX -> {os.path.relpath(OUT_DIR)}  (mono 48kHz 16-bit, đỉnh -3dBFS)")
    for name, fn in SFX:
        write_wav(name, apply_fades_normalize(fn()))
    print("Xong.")
