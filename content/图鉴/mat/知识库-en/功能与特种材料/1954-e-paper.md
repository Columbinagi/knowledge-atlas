## 1954. Electrophoretic Display

- id: `e-paper`
- 主题: `t7`

### 是什么
E-paper is electrophoretic bistable display technology — "the image stays even when power is cut": charged black and white microparticles flip over and line up in an electric field, black on white, without power. Its display layer is built from microcapsules or microcup structures: white particles carrying positive charge and black particles carrying negative charge are suspended in a transparent liquid, and when a voltage is applied across the top and bottom electrodes the particles migrate along the field to the viewing face, forming black and white pixels. "Bistable" means neither display state needs continuous power — once the field is removed the particles stay where they are and the image holds by itself. It is a reflective display: it uses ambient light rather than a backlight, so there is no backlight flicker and it is clearer, not dimmer, in strong light. Mass production is dominated by black and white and three-colour (black-white-red, black-white-yellow), while colour e-paper is another technical branch.

### 别名
E-ink screen, EPD, electrophoretic display

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Electrophoretic display: bistable e-paper made of electrophoretic particles"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">E-paper: the image stays without power</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Black and white particles flip</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Bistable, near-zero static power</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Mainstay of readers and price tags</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话
Charged black and white particles flip in an electric field, black on white, without power.

### 演示注解
Figure note: black and white particles flip electrophoretically.

### 正文分点
#### The flip of the electrophoretic microcapsule
The black and white particles inside a microcapsule carry opposite charges — reverse the field and they swap faces, and their arrangement is the image. A single microcapsule is in the tens of micrometers in diameter and holds a transparent suspension with two groups of charged particles; the pixel electrode is below and the transparent common electrode above, so once the field reverses, black and white particles exchange places, and whether it is black on white or white on black depends entirely on electrode polarity. Grey scales are not made by directly "dimming" the voltage but by a drive waveform that controls how far the particles travel — some reach the top, some stay midway, and the eye sees mid grey. Three-colour e-paper adds a third group of particles with a different charge, and uses threshold voltage differences to push each to the viewing face. The "black flash" on refresh is exactly the clearing waveform tearing the old image down to start over.

#### Bistability = zero static power
Power is drawn only in the instant of a page turn — standby power on the same image is close to zero, and bistability is the physical root of that saving. With the display layer not refreshing there is no current, and the standby draw of the whole device comes mainly from the driver chip and the wireless module, at microwatt to milliwatt level, which is why an e-reader lasts weeks on one charge and a price tag battery lasts years. What really eats power is refresh: a full-screen refresh must tear down and rewrite every pixel, costing noticeably more energy and time than a partial refresh. The contrast with liquid crystal makes the point: an LCD keeps its backlight lit and holds each pixel's orientation by voltage, and goes dark when power is cut; e-paper draws current only to change the image, and the image stays after power is cut. The price of that saving is refresh rate — which is the fundamental reason it holds static display and cannot enter video.

#### The eye-friendly logic of reflective reading
Reading entirely by reflected ambient light, with no self-emitted blue light — the physical basis of the paper-like reading experience and a boon to the eyes. The e-paper surface scatters ambient light back to the eye, imaging the way paper does, so there is no backlight flicker and no blue peak from a self-emitting screen; in direct sunlight it is clearer instead, which a self-emitting screen cannot match. Industry figures put black and white e-paper reflectance at about forty percent and contrast at more than ten to one, close to newsprint in feel. When ambient light is short a front light is switched on: a light guide spreads LED light evenly across the display face, so the light does not shine straight into the eye and the blue component is low, but "needs no light at all" is a misunderstanding — it only needs no backlight. Wide viewing angle and no glare are the experience reasons readers picked it.

#### Refresh modes and colour
An e-paper's refresh strategy decides whether it is pleasant to use. A full-screen refresh is the most thorough but flashes black; a partial refresh changes only the region and turns pages fast without flashing; a fast refresh trades image quality for speed and suits input and page turns — one panel switches waveforms by scene. Repeated partial refreshes accumulate ghosting: particles from the old image have not fully returned and a faint ghost sits under the new image, cleared by a periodic full refresh. Colourization currently takes two routes: the colour filter route stacks RGB filters over the black and white layer, cheap and fast to refresh, but each pixel transmits only a third of the light, so reflectance and saturation are both discounted; printed colour puts cyan, magenta, yellow and white particles directly into microcups for fuller colour at the cost of slow refresh and high cost. Neither route has settled the physical account that "colour means darker".

### 使用场景
**什么时候用**

- E-book readers
- Electronic price tags and shelf labels
- Phone secondary screens and wristwatches
- Outdoor information boards and bus stop signs in strong sun — reflective technology is clearer in direct light
- Battery-powered shelf labels and industrial meters that go years without a battery change

**什么时候不用**

- Video and games — low refresh rate and ghosting
- Displays wanting vivid colour and high saturation — the colour grade discounts both reflectance and saturation

### 容易混淆
- vs **liquid-crystal**：An LCD holds brightness and darkness by continuous voltage (dark when power is cut), e-paper is bistable and remembers the image (not extinguished when power is cut) — a world of difference in power.
- vs **oled-material**：OLED emits its own light, refreshes fast and has a wide gamut; e-paper reflects light with zero refresh power — dynamic video versus static reading.
- vs **paper**：Paper has higher reflectance, costs almost nothing and is recyclable, but the content is fixed once printed; e-paper can refresh, store and connect, at the cost of a battery and driver circuits — "paper for one-off content, e-paper for content that changes".

### 选择题
Why does the image on e-paper not disappear when power is cut?
- A. There is a battery inside the e-paper that keeps supplying power
- B. E-paper refreshes so fast that it never has time to go dark
- C. The image is stored in the glass and cannot disappear
- D. Bistable — the particles form the image where they stop, and do not move without a field, so the image holds without drawing power

答案: D

解析: Bistable: black and white particles resting at the top or bottom of the microcapsule show white or black — with no field the particles are pinned in place, and holding the image needs no continuous power.

### 接下来学什么
- [[liquid-crystal]] —— compare against liquid crystal materials
- [[oled-material]] —— compare against OLED materials

### 来源
- Industry consensus (as of 2026-10)
