import axios from 'axios';
import { STRAVA_CONFIG } from '../config/strava';

export interface StravaTokens {
    access_token: string;
    refresh_token: string;
    expires_at: number;
    athlete?: {
        id: number;
        username: string;
        firstname: string;
        lastname: string;
        profile: string;
    };
}

export interface StravaActivity {
    id: number;
    name: string;
    distance: number;
    moving_time: number;
    elapsed_time: number;
    total_elevation_gain: number;
    type: string;
    start_date: string;
    average_speed: number;
    max_speed: number;
    average_heartrate?: number;
    max_heartrate?: number;
}

// Exchange authorization code for access token
export const exchangeToken = async (code: string): Promise<StravaTokens> => {
    try {
        const params = new URLSearchParams();
        params.append('client_id', STRAVA_CONFIG.CLIENT_ID);
        params.append('client_secret', STRAVA_CONFIG.CLIENT_SECRET);
        params.append('code', code);
        params.append('grant_type', 'authorization_code');

        const response = await axios.post(STRAVA_CONFIG.TOKEN_URL, params);

        return response.data;
    } catch (error) {
        console.error('Error exchanging token:', error);
        throw new Error('Failed to exchange authorization code for token');
    }
};

// Save tokens to localStorage
export const saveTokens = (tokens: StravaTokens): void => {
    localStorage.setItem('strava_access_token', tokens.access_token);
    localStorage.setItem('strava_refresh_token', tokens.refresh_token);
    localStorage.setItem('strava_expires_at', tokens.expires_at.toString());
    if (tokens.athlete) {
        localStorage.setItem('strava_athlete', JSON.stringify(tokens.athlete));
    }
};

// Get access token from localStorage
export const getAccessToken = (): string | null => {
    return localStorage.getItem('strava_access_token');
};

// Get athlete data from localStorage
export const getAthlete = (): StravaTokens['athlete'] | null => {
    const athleteData = localStorage.getItem('strava_athlete');
    return athleteData ? JSON.parse(athleteData) : null;
};

// Check if token is valid
export const isTokenValid = (): boolean => {
    const expiresAt = localStorage.getItem('strava_expires_at');
    if (!expiresAt) return false;

    const expirationTime = parseInt(expiresAt, 10);
    const currentTime = Math.floor(Date.now() / 1000);

    return currentTime < expirationTime;
};

// Clear all tokens
export const clearTokens = (): void => {
    localStorage.removeItem('strava_access_token');
    localStorage.removeItem('strava_refresh_token');
    localStorage.removeItem('strava_expires_at');
    localStorage.removeItem('strava_athlete');
};

// Fetch athlete's activities
export const fetchActivities = async (
    page: number = 1,
    perPage: number = 30
): Promise<StravaActivity[]> => {
    const accessToken = getAccessToken();

    if (!accessToken) {
        throw new Error('No access token found');
    }

    if (!isTokenValid()) {
        throw new Error('Token has expired');
    }

    try {
        const response = await axios.get(`${STRAVA_CONFIG.API_URL}/athlete/activities`, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            },
            params: {
                page,
                per_page: perPage
            }
        });

        return response.data;
    } catch (error) {
        console.error('Error fetching activities:', error);
        throw new Error('Failed to fetch activities from Strava');
    }
};

// Fetch athlete stats
export const fetchAthleteStats = async (athleteId: number) => {
    const accessToken = getAccessToken();

    if (!accessToken) {
        throw new Error('No access token found');
    }

    try {
        const response = await axios.get(
            `${STRAVA_CONFIG.API_URL}/athletes/${athleteId}/stats`,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            }
        );

        return response.data;
    } catch (error) {
        console.error('Error fetching athlete stats:', error);
        throw new Error('Failed to fetch athlete stats from Strava');
    }
};
