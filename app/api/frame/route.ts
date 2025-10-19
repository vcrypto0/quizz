import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Handle different frame interactions
    if (body.untrustedData?.buttonIndex === 1) {
      // Start Quiz button
      return new NextResponse(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta property="fc:frame" content="vNext" />
            <meta property="fc:frame:image" content="https://quizz-delta-ten.vercel.app/sphere.svg" />
            <meta property="fc:frame:button:1" content="Take Quiz" />
            <meta property="fc:frame:button:1:action" content="link" />
            <meta property="fc:frame:button:1:target" content="https://quizz-delta-ten.vercel.app" />
            <meta property="fc:frame:post_url" content="https://quizz-delta-ten.vercel.app/api/frame" />
          </head>
          <body>
            <h1>Crypto Quiz Challenge</h1>
            <p>Ready to test your crypto knowledge?</p>
          </body>
        </html>
      `, {
        headers: {
          'Content-Type': 'text/html',
        },
      });
    }
    
    if (body.untrustedData?.buttonIndex === 2) {
      // Share Score button
      return new NextResponse(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta property="fc:frame" content="vNext" />
            <meta property="fc:frame:image" content="https://quizz-delta-ten.vercel.app/sphere.svg" />
            <meta property="fc:frame:button:1" content="Take Quiz" />
            <meta property="fc:frame:button:1:action" content="link" />
            <meta property="fc:frame:button:1:target" content="https://quizz-delta-ten.vercel.app" />
            <meta property="fc:frame:post_url" content="https://quizz-delta-ten.vercel.app/api/frame" />
          </head>
          <body>
            <h1>Share Your Score!</h1>
            <p>Challenge your friends to beat your crypto quiz score!</p>
          </body>
        </html>
      `, {
        headers: {
          'Content-Type': 'text/html',
        },
      });
    }

    // Default response
    return new NextResponse(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta property="fc:frame" content="vNext" />
          <meta property="fc:frame:image" content="https://quizz-delta-ten.vercel.app/sphere.svg" />
          <meta property="fc:frame:button:1" content="Start Quiz" />
          <meta property="fc:frame:button:1:action" content="link" />
          <meta property="fc:frame:button:1:target" content="https://quizz-delta-ten.vercel.app" />
          <meta property="fc:frame:post_url" content="https://quizz-delta-ten.vercel.app/api/frame" />
        </head>
        <body>
          <h1>Crypto Quiz Challenge</h1>
          <p>Test your crypto knowledge!</p>
        </body>
      </html>
    `, {
      headers: {
        'Content-Type': 'text/html',
      },
    });

  } catch (error) {
    console.error('Frame API error:', error);
    return new NextResponse('Error processing frame', { status: 500 });
  }
}

export async function GET() {
  return new NextResponse(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="https://quizz-delta-ten.vercel.app/sphere.svg" />
        <meta property="fc:frame:button:1" content="Start Quiz" />
        <meta property="fc:frame:button:1:action" content="link" />
        <meta property="fc:frame:button:1:target" content="https://quizz-delta-ten.vercel.app" />
        <meta property="fc:frame:post_url" content="https://quizz-delta-ten.vercel.app/api/frame" />
      </head>
      <body>
        <h1>Crypto Quiz Challenge</h1>
        <p>Test your crypto knowledge!</p>
      </body>
    </html>
  `, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}
