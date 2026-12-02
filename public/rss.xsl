<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title><xsl:value-of select="/rss/channel/title" /> — RSS Feed</title>
        <style>
          body { font-family: system-ui, -apple-system, sans-serif; max-width: 68ch; margin: 2rem auto; padding: 0 1.25rem; line-height: 1.6; color: #100f0f; background: #fffcf0; }
          @media (prefers-color-scheme: dark) { body { color: #cecdc3; background: #100f0f; } a { color: #4385be; } .meta { color: #878580; } .banner { background: #1c1b1a; border-color: #282726; } }
          .banner { padding: 0.9rem 1.1rem; border-radius: 6px; border: 1px solid #e6e4d9; background: #f2f0e5; margin-bottom: 2rem; font-size: 0.9rem; }
          ul { list-style: none; padding: 0; }
          li { padding: 0.9rem 0; border-bottom: 1px solid #e6e4d9; }
          .meta { font-size: 0.85rem; color: #6f6e69; }
          a { color: #205ea6; text-decoration: none; font-weight: 600; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="banner">
          <strong>RSS Feed</strong> — Copy this URL into your RSS reader to subscribe to
          <strong><xsl:value-of select="/rss/channel/title" /></strong>.
          <a href="/">← Back to site</a>
        </div>
        <h1><xsl:value-of select="/rss/channel/title" /></h1>
        <p><xsl:value-of select="/rss/channel/description" /></p>
        <ul>
          <xsl:for-each select="/rss/channel/item">
            <li>
              <a href="{link}"><xsl:value-of select="title" /></a>
              <div class="meta"><xsl:value-of select="pubDate" /></div>
              <p><xsl:value-of select="description" /></p>
            </li>
          </xsl:for-each>
        </ul>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
