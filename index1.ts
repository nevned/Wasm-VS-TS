function fibTS(n: number): number {
    if (n <= 1) return n;
    return fibTS(n - 1) + fibTS(n - 2);
}