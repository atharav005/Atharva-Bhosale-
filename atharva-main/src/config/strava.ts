export const STRAVA_CONFIG = {
    CLIENT_ID: '162789',
    CLIENT_SECRET: '8c9787db799647661528ef5cd9fec32792d88bc9',
    REDIRECT_URI: 'http://localhost:5173/callback',
    AUTH_URL: 'https://www.strava.com/oauth/authorize',
    TOKEN_URL: 'https://www.strava.com/oauth/token',
    API_URL: 'https://www.strava.com/api/v3',
    SCOPE: 'activity:read_all'
};

export const getAuthorizationUrl = () => {
    const params = new URLSearchParams({
        client_id: STRAVA_CONFIG.CLIENT_ID,
        response_type: 'code',
        redirect_uri: STRAVA_CONFIG.REDIRECT_URI,
        scope: STRAVA_CONFIG.SCOPE,
        approval_prompt: 'auto'
    });

    return `${STRAVA_CONFIG.AUTH_URL}?${params.toString()}`;
};
