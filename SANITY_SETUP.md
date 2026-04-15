# Sanity Schema Definitions

To use this portfolio with Sanity, create the following schemas in your Sanity Studio.

## 1. Hero
```javascript
export default {
  name: 'hero',
  title: 'Hero Section',
  type: 'document',
  fields: [
    { name: 'name', type: 'string' },
    { name: 'role', type: 'string' },
    { name: 'valueProposition', type: 'text' },
    { name: 'image', type: 'image' }
  ]
}
```

## 2. About
```javascript
export default {
  name: 'about',
  title: 'About Section',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'subtitle', type: 'string' },
    { name: 'description', type: 'text' },
    { name: 'image', type: 'image' },
    {
      name: 'stats',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string' },
          { name: 'value', type: 'string' },
          { name: 'desc', type: 'string' },
          { name: 'color', type: 'string' }
        ]
      }]
    },
    {
      name: 'details',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string' },
          { name: 'value', type: 'string' }
        ]
      }]
    }
  ]
}
```

## 3. Case Study
```javascript
export default {
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'id', type: 'slug', options: { source: 'title' } },
    { name: 'category', type: 'string' },
    { name: 'image', type: 'image' },
    { name: 'gallery', type: 'array', of: [{ type: 'image' }] },
    { name: 'context', type: 'text' },
    { name: 'goal', type: 'text' },
    { name: 'challenge', type: 'text' },
    { name: 'strategy', type: 'text' },
    { name: 'execution', type: 'text' },
    { name: 'whatIDid', type: 'text' },
    { name: 'crossFunctional', type: 'text' },
    { name: 'outcome', type: 'text' },
    { name: 'keyLearning', type: 'text' },
    { name: 'tools', type: 'array', of: [{ type: 'string' }] },
    { name: 'accentColor', type: 'string' },
    { name: 'orderRank', type: 'number' }
  ]
}
```

## 4. Experience
```javascript
export default {
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    { name: 'company', type: 'string' },
    { name: 'logo', type: 'image' },
    { name: 'role', type: 'string' },
    { name: 'time', type: 'string' },
    { name: 'startDate', type: 'date' },
    { name: 'impact', type: 'array', of: [{ type: 'string' }] }
  ]
}
```

## 5. Toolkit
```javascript
export default {
  name: 'toolkit',
  title: 'Toolkit',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'desc', type: 'text' },
    { name: 'icon', type: 'slug' }, // Lucide icon name
    { name: 'color', type: 'string' },
    { name: 'items', type: 'array', of: [{ type: 'string' }] },
    { name: 'orderRank', type: 'number' }
  ]
}
```

## 6. Contact
```javascript
export default {
  name: 'contact',
  title: 'Contact Info',
  type: 'document',
  fields: [
    { name: 'belief', type: 'string' },
    { name: 'quote', type: 'text' },
    { name: 'email', type: 'string' },
    { name: 'linkedin', type: 'url' },
    { name: 'resumeUrl', type: 'url' },
    {
      name: 'socialLinks',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'platform', type: 'string' },
          { name: 'url', type: 'url' }
        ]
      }]
    }
  ]
}
```
