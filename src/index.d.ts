/** All monetary amounts are non-negative safe integers in the chosen currency's minor units. */
export interface Cost { label: string; amount: number }
export interface BudgetInput { travelers: number; currency: string; perPerson?: Cost[]; group?: Cost[] }
export interface BudgetResult { currency: string; travelers: number; individualSubtotal: number; groupSubtotal: number; total: number; averagePerTravelerFloor: number; remainder: number }
export function calculateBudget(input: BudgetInput): BudgetResult;
/** ISO calendar dates YYYY-MM-DD, checkout excluded. */
export function countNights(checkIn: string, checkOut: string): number;
export interface Coordinates { lat: number; lon: number }
/** Spherical great-circle estimate in km, not a road or walking distance. */
export function distanceKm(a: Coordinates, b: Coordinates): number;
export interface Stay { city: string; checkIn: string; checkOut: string }
export interface StaySegment extends Stay { nights: number }
export interface StayPlan { segments: StaySegment[]; lodgingNights: number; gapNights: number; tripNights: number }
export function planStays(stays: Stay[]): StayPlan;
export interface Offer { id: string; currency: string; travelers: number; total: number }
/** Sorts comparable offers by total without mutating the input. */
export function compareOffers(offers: Offer[]): Offer[];
