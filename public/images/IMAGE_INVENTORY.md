# Precision Sewer Inspections - Website Image Inventory

**Location:** `/home/ubuntu/precision_sewer_inspection/nextjs_space/public/images/`

**Date Created:** February 23, 2026

---

## Image Summary

All 10 professional images have been successfully acquired and saved for the Precision Sewer Inspections website. Images are optimized for web use and meet the specified aspect ratio requirements.

---

## Detailed Image List

### 1. Hero Equipment Image
- **Filename:** `hero_equipment.jpg`
- **Dimensions:** 1280x720 pixels
- **Aspect Ratio:** 16:9 (landscape)
- **Description:** Professional RIDGID SeeSnake inspection camera equipment and reels
- **Source:** Web search (YouTube thumbnail)
- **Use Case:** Hero section, homepage banner

### 2. Technician Performing Inspection
- **Filename:** `tech_inspection.png`
- **Dimensions:** 938x518 pixels
- **Aspect Ratio:** ~16:9 (landscape)
- **Description:** Technician performing main sewer line camera inspection
- **Source:** Web search (TE Certified Plumbing)
- **Use Case:** Services section, about page

### 3. Root Intrusion in Sewer Pipe
- **Filename:** `root_intrusion.jpg`
- **Dimensions:** 1400x1400 pixels
- **Aspect Ratio:** 1:1 (square)
- **Description:** Camera view showing tree roots infiltrating sewer pipe
- **Source:** Web search (Plumbers 365)
- **Use Case:** Common problems section, service details

### 4. Cracked/Broken Sewer Pipe
- **Filename:** `cracked_pipe.jpg`
- **Dimensions:** 800x800 pixels
- **Aspect Ratio:** 1:1 (square)
- **Description:** Camera inspection view of damaged sewer pipe
- **Source:** Web search (Dr. Drain Co.)
- **Use Case:** Common problems section, service details

### 5. Pipe Bellying/Sagging Issue
- **Filename:** `pipe_bellying.png`
- **Dimensions:** 1024x1024 pixels
- **Aspect Ratio:** 1:1 (square)
- **Description:** Camera view showing pipe sag where water pools
- **Source:** AI Generated (Ideogram)
- **Use Case:** Common problems section, service details

### 6. Blockage in Pipe
- **Filename:** `blockage.jpg`
- **Dimensions:** 600x600 pixels
- **Aspect Ratio:** 1:1 (square)
- **Description:** Camera view of obstruction/blockage in sewer line
- **Source:** Web search (Jimmy Joe's Plumbing)
- **Use Case:** Common problems section, service details

### 7. Scale Buildup in Pipe
- **Filename:** `scale_buildup.png`
- **Dimensions:** 1024x1024 pixels
- **Aspect Ratio:** 1:1 (square)
- **Description:** Camera view showing mineral deposits and scale on pipe walls
- **Source:** AI Generated (Ideogram)
- **Use Case:** Common problems section, service details

### 8. Offset Pipe Joint
- **Filename:** `offset_joint.png`
- **Dimensions:** 1024x1024 pixels
- **Aspect Ratio:** 1:1 (square)
- **Description:** Camera view of misaligned pipe joint connection
- **Source:** AI Generated (Ideogram)
- **Use Case:** Common problems section, service details

### 9. Male Technician Portrait
- **Filename:** `tech_male.png`
- **Dimensions:** 864x1152 pixels
- **Aspect Ratio:** 3:4 (portrait)
- **Description:** Professional portrait of male sewer inspection technician
- **Source:** AI Generated (Ideogram)
- **Status:** Removed from `public/` on 2026-12-16. No page used it, the person is AI-generated, and the shirt reads "Precision Sewer Inspection" without the final S. The original is kept, unserved, at `_quarantine/2026-12-16-image-originals/public__images__tech_male.png`.

### 10. Female Technician Portrait
- **Filename:** `tech_female.png`
- **Dimensions:** 864x1152 pixels
- **Aspect Ratio:** 3:4 (portrait)
- **Description:** Professional portrait of female sewer inspection technician
- **Source:** AI Generated (Ideogram)
- **Status:** Removed from `public/` on 2026-12-16 (owner instruction: the person shown is not an employee, and the shirt reads "Precision Sewer Inspection" without the final S). No page used it. The original is kept, unserved, at `_quarantine/2026-12-16-image-originals/public__images__tech_female.png`.

---

## Usage in Next.js

All images are stored in the `public/images/` directory and can be referenced in your Next.js components using:

```jsx
import Image from 'next/image'

// Example usage
<Image 
  src="/images/hero_equipment.jpg" 
  alt="RIDGID SeeSnake Inspection Equipment"
  width={1280}
  height={720}
/>
```

Or for standard HTML:

```html
<img src="/images/hero_equipment.jpg" alt="RIDGID SeeSnake Inspection Equipment" />
```

---

## Image Optimization Notes

- All images are web-optimized and ready for production use
- Consider using Next.js Image component for automatic optimization
- Generated images (PNG format) may benefit from WebP conversion for better performance
- All aspect ratios meet the specified requirements for responsive design

---

## Brand Alignment

Images selected and generated to reflect:
- ✓ Professional appearance
- ✓ Technical competence
- ✓ RIDGID SeeSnake equipment focus
- ✓ Trustworthy service provider image
- ✓ Suitable for B2B and B2C audiences
- ✓ Central Indiana market positioning


---

## Added 2026-12-17 (owner-supplied team images)

Supplied by the owner in `PSI-Website-Team.zip`. The owner's note describes them as AI-assisted likenesses of the real people named, and all lettering reads "Precision Sewer Inspections".

- `tech_hero.jpg` — 2400x1600, 3:2. Ryan feeding a sewer inspection camera cable into an outdoor cleanout beside a red reel and monitor. Replaces the earlier hero photo (kept at `_quarantine/2026-12-16-image-originals/public__images__tech_hero.jpg`). Used on the home page, the services page and service-area pages.
- `team/ryan.webp` — 900x1200, 3:4. Cropped from the same source as `tech_hero.jpg`. About page team section.
- `team/douglas.webp` — 900x1200, 3:4. Douglas holding a tablet and work gloves. About page team section.
- `team/dave.webp` — 900x1200, 3:4. Dave, plumbing partner, arms folded. About page team section.
