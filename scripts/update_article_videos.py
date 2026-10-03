import os
import re

articles = {
    'ai-consulting-cheat-sheet': ('002_Prompt-Abstract-high-tech-visual-of-an-autonomous-_a.mp4', 'ai-consulting-cheat-sheet-2026.jpg'),
    'make-3000-month-home-2026': ('005_AI-Automation-ROI-Analytics-Concept_a.mp4', '45-ways-make-3000-month-home-2026.jpg'),
    'niche-validation-framework': ('007_Solutions-Architecture-System-Integration_a.mp4', '6-step-niche-validation-framework.jpg'),
    'trillion-dollar-industries-2030': ('006_Prompt-Modern-3D-infographic-concept-showing-autom_a.mp4', '10-trillion-dollar-industries-2030.jpg'),
    'faceless-digital-businesses-ai': ('008_Prompt-Isometric-3D-dark-mode-network-diagram-inte_a.mp4', '26-faceless-digital-businesses-ai.jpg'),
    'one-person-million-dollar-stack': ('004_Prompt-3D-isometric-illustration-of-a-futuristic-A_a.mp4', 'one-person-million-dollar-stack.jpg')
}

base_dir = '/opt/xennials/build/blog'

for slug, (video, poster) in articles.items():
    path = os.path.join(base_dir, slug, 'index.html')
    if not os.path.exists(path):
        print(f"Skipping {path}: not found")
        continue
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    old_pattern = re.compile(
        r'<div class="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 aspect-video shadow-2xl">\s*<img src="/assets/images/blog/[^"]+"[^>]*>\s*</div>'
    )
    new_block = f'''<div class="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 aspect-video shadow-2xl group/video">
                    <video autoplay loop muted playsinline preload="metadata" poster="/assets/images/blog/{poster}" class="w-full h-full object-cover">
                        <source src="/videos/{video}" type="video/mp4">
                    </video>
                </div>'''
    if old_pattern.search(content):
        updated = old_pattern.sub(new_block, content)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(updated)
        print(f"Updated {slug}")
    else:
        print(f"Pattern not found in {slug}")
