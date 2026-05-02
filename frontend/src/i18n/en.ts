import type { TranslationKey } from './zh'

export const en: Record<TranslationKey, string> = {
  // Navigation
  'nav.myProjects': 'My Projects',
  'nav.quickCreate': 'Quick Create',

  // Home
  'home.hero.title1': 'Turn Photos Into',
  'home.hero.title2': 'Bead Pixel Art',
  'home.hero.desc': 'Upload any image, intelligently convert to bead pixel style, get color formulas, and start your creative journey',
  'home.hero.cta': 'Quick Create',
  'home.howItWorks.title': 'How It Works',
  'home.howItWorks.desc': 'From digital photos to physical crafts, just three steps',
  'home.step.upload.title': 'Upload & Convert',
  'home.step.upload.desc': 'Drop any image, intelligently pixelate and map to available bead colors',
  'home.step.edit.title': 'Real-time Edit',
  'home.step.edit.desc': 'Adjust palette, grid size, and manually edit beads on the interactive canvas',
  'home.step.export.title': 'Material List',
  'home.step.export.desc': 'Get precise color and quantity list, export pattern to start crafting',

  // Projects
  'projects.title': 'Workspace',
  'projects.subtitle': 'Jump back into your creative bead boards',
  'projects.filter': 'Filter',
  'projects.newProject': 'New Project',
  'projects.newProjectDesc': 'Start a blank board',
  'projects.palettes': 'Palettes',
  'projects.updated': 'Updated',
  'projects.empty': 'No projects yet. Click above to create your first project',
  'projects.create.title': 'New Project',
  'projects.create.name': 'Project Name',
  'projects.create.namePlaceholder': 'My Bead Project',
  'projects.create.pixelSize': 'Default Pixel Size',
  'projects.create.cancel': 'Cancel',
  'projects.create.confirm': 'Create',
  'projects.delete.title': 'Delete Project',
  'projects.delete.message': 'Are you sure you want to delete this project? All images in the project will be permanently deleted. This action cannot be undone.',
  'projects.delete.cancel': 'Cancel',
  'projects.delete.confirm': 'Delete',

  // Project Detail
  'project.addImage': 'Add Image',
  'project.uploadHint': 'Upload or drag image',
  'project.uploadFormats': 'JPG, PNG, WebP',
  'project.beads': 'beads',
  'project.empty': 'No images yet. Upload an image to start creating',
  'project.processing': 'Processing image...',
  'project.notFound': 'Project not found',
  'project.backToList': 'Back to project list',
  'project.deleteImage.title': 'Delete Image',
  'project.deleteImage.message': 'Are you sure you want to delete this image? This action cannot be undone.',

  // Project Settings
  'settings.title': 'Project Settings',
  'settings.pixelSize': 'Default Pixel Size',
  'settings.autoSave': 'Auto-save',
  'settings.paletteTitle': 'Project Palettes',
  'settings.noColors': 'No colors added',
  'settings.newPalette': 'New Palette',
  'settings.editPalette': 'Edit Palette',
  'settings.deletePalette.title': 'Delete Palette',
  'settings.deletePalette.message': 'Are you sure you want to delete this palette? At least one palette must remain in the project.',

  // Editor
  'editor.tools': 'Tools',
  'editor.draw': 'Draw',
  'editor.fill': 'Fill',
  'editor.erase': 'Erase',
  'editor.upload': 'Upload Reference',
  'editor.uploadHint': 'Click to Upload',
  'editor.uploadDrag': 'or drag and drop image',
  'editor.brushSize': 'Brush Size',
  'editor.palette': 'Palette',
  'editor.activeColor': 'Active Color',
  'editor.addCustomColor': 'Add Custom Color',
  'editor.save': 'Save',
  'editor.undo': 'Undo',
  'editor.newCanvas': 'New Canvas',
  'editor.cursorPosition': 'Position',
  'editor.cursorColor': 'Color',
  'editor.noSelection': '--',
  'editor.colorStats': 'Color Statistics',
  'editor.totalBeads': 'Total Beads',
  'editor.processing': 'Processing image...',
  'editor.loading': 'Loading...',
  'editor.emptyState': 'Upload an image to start creating',
  'editor.emptyFormats': 'Supports JPG, PNG, WebP formats',
  'editor.export': 'Export Settings',
  'editor.exportScale': 'Scale',
  'editor.exportWithStats': 'Include Statistics',

  // Palette Dropdown
  'palette.select': 'Select Palette',

  // Color Picker
  'colorPicker.title': 'Pick a Color',
  'colorPicker.hex': 'HEX Value',
  'colorPicker.cancel': 'Cancel',
  'colorPicker.add': 'Add to Palette',

  // Time
  'time.justNow': 'just now',
  'time.minutesAgo': 'minutes ago',
  'time.hoursAgo': 'hours ago',
  'time.daysAgo': 'days ago',

  // Common
  'common.cancel': 'Cancel',
  'common.confirm': 'Confirm',
  'common.delete': 'Delete',
  'common.edit': 'Edit',
  'common.save': 'Save',

  // Footer
  'footer.copyright': '© 2025 Pixel Workshop. Built with React + Vite',

  // Errors
  'error.uploadFormat': 'Please upload JPG, PNG, or WebP format images',
  'error.uploadSize': 'File size cannot exceed 10MB',
  'error.uploadFailed': 'Image loading failed',
}
