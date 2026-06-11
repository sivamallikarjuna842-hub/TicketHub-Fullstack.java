/**
 * DSA Implementations for Ticket Booking System
 * - Binary Search for efficient seat lookup
 * - PriorityQueue for VIP booking management
 * - Graph for venue seat arrangements
 * - Hashing for quick ticket lookups
 */

// Binary Search for efficient seat lookups
export function binarySearchSeat(seats: number[], targetSeatId: number): number {
  let left = 0;
  let right = seats.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (seats[mid] === targetSeatId) {
      return mid;
    } else if (seats[mid] < targetSeatId) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}

// Priority Queue for VIP Booking
export class PriorityQueue<T> {
  private heap: { data: T; priority: number }[] = [];

  enqueue(data: T, priority: number): void {
    this.heap.push({ data, priority });
    this.bubbleUp(this.heap.length - 1);
  }

  dequeue(): T | undefined {
    if (this.heap.length === 0) return undefined;

    const root = this.heap[0];
    const last = this.heap.pop();

    if (this.heap.length > 0 && last) {
      this.heap[0] = last;
      this.bubbleDown(0);
    }

    return root.data;
  }

  private bubbleUp(index: number): void {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.heap[index].priority < this.heap[parentIndex].priority) {
        [this.heap[index], this.heap[parentIndex]] = [
          this.heap[parentIndex],
          this.heap[index],
        ];
        index = parentIndex;
      } else {
        break;
      }
    }
  }

  private bubbleDown(index: number): void {
    while (true) {
      let lowestIndex = index;
      const leftIndex = 2 * index + 1;
      const rightIndex = 2 * index + 2;

      if (
        leftIndex < this.heap.length &&
        this.heap[leftIndex].priority < this.heap[lowestIndex].priority
      ) {
        lowestIndex = leftIndex;
      }

      if (
        rightIndex < this.heap.length &&
        this.heap[rightIndex].priority < this.heap[lowestIndex].priority
      ) {
        lowestIndex = rightIndex;
      }

      if (lowestIndex !== index) {
        [this.heap[index], this.heap[lowestIndex]] = [
          this.heap[lowestIndex],
          this.heap[index],
        ];
        index = lowestIndex;
      } else {
        break;
      }
    }
  }

  isEmpty(): boolean {
    return this.heap.length === 0;
  }

  size(): number {
    return this.heap.length;
  }
}

// Graph for venue seat arrangements
export class SeatGraph {
  private adjacencyList: Map<number, number[]> = new Map();
  private seats: Map<number, { row: number; col: number; available: boolean }> =
    new Map();

  addSeat(seatId: number, row: number, col: number): void {
    this.seats.set(seatId, { row, col, available: true });
    if (!this.adjacencyList.has(seatId)) {
      this.adjacencyList.set(seatId, []);
    }
  }

  connectSeats(seatId1: number, seatId2: number): void {
    if (!this.adjacencyList.has(seatId1)) {
      this.adjacencyList.set(seatId1, []);
    }
    if (!this.adjacencyList.has(seatId2)) {
      this.adjacencyList.set(seatId2, []);
    }

    this.adjacencyList.get(seatId1)?.push(seatId2);
    this.adjacencyList.get(seatId2)?.push(seatId1);
  }

  getAdjacentSeats(seatId: number): number[] {
    return this.adjacencyList.get(seatId) || [];
  }

  reserveSeat(seatId: number): boolean {
    const seat = this.seats.get(seatId);
    if (seat && seat.available) {
      seat.available = false;
      return true;
    }
    return false;
  }

  releaseSeat(seatId: number): boolean {
    const seat = this.seats.get(seatId);
    if (seat) {
      seat.available = true;
      return true;
    }
    return false;
  }

  isSeatAvailable(seatId: number): boolean {
    return this.seats.get(seatId)?.available || false;
  }

  // BFS to find nearby available seats
  findNearbyAvailableSeats(seatId: number, distance: number): number[] {
    const visited = new Set<number>();
    const queue: [number, number][] = [[seatId, 0]];
    const result: number[] = [];

    while (queue.length > 0) {
      const [current, dist] = queue.shift()!;

      if (visited.has(current) || dist > distance) continue;
      visited.add(current);

      if (this.isSeatAvailable(current) && current !== seatId) {
        result.push(current);
      }

      if (dist < distance) {
        const adjacent = this.getAdjacentSeats(current);
        for (const neighbor of adjacent) {
          if (!visited.has(neighbor)) {
            queue.push([neighbor, dist + 1]);
          }
        }
      }
    }

    return result;
  }
}

// Hash Table for quick ticket lookups
export class TicketRegistry {
  private tickets: Map<string, any> = new Map();
  private userTickets: Map<string, string[]> = new Map();

  registerTicket(ticketId: string, ticketData: any): void {
    this.tickets.set(ticketId, { ...ticketData, createdAt: new Date() });

    if (!this.userTickets.has(ticketData.userId)) {
      this.userTickets.set(ticketData.userId, []);
    }
    this.userTickets.get(ticketData.userId)?.push(ticketId);
  }

  getTicket(ticketId: string): any | null {
    return this.tickets.get(ticketId) || null;
  }

  getUserTickets(userId: string): string[] {
    return this.userTickets.get(userId) || [];
  }

  cancelTicket(ticketId: string): boolean {
    if (this.tickets.has(ticketId)) {
      const ticket = this.tickets.get(ticketId);
      this.tickets.delete(ticketId);

      const userTickets = this.userTickets.get(ticket.userId);
      if (userTickets) {
        const index = userTickets.indexOf(ticketId);
        if (index > -1) {
          userTickets.splice(index, 1);
        }
      }
      return true;
    }
    return false;
  }

  getAllTickets(): any[] {
    return Array.from(this.tickets.values());
  }
}

// Quick Sort for sorting events by popularity/price
export function quickSortByPrice(
  items: any[],
  ascending: boolean = true
): any[] {
  if (items.length <= 1) return items;

  const pivot = items[0];
  const left = items.slice(1).filter((x) => x.price <= pivot.price);
  const right = items.slice(1).filter((x) => x.price > pivot.price);

  const sorted = [...quickSortByPrice(left, ascending), pivot, ...quickSortByPrice(right, ascending)];
  return ascending ? sorted : sorted.reverse();
}

// Merge Sort for stable sorting
export function mergeSortByRating(items: any[], ascending: boolean = false): any[] {
  if (items.length <= 1) return items;

  const mid = Math.floor(items.length / 2);
  const left = mergeSortByRating(items.slice(0, mid), ascending);
  const right = mergeSortByRating(items.slice(mid), ascending);

  return mergeByRating(left, right, ascending);
}

function mergeByRating(left: any[], right: any[], ascending: boolean): any[] {
  const result: any[] = [];
  let i = 0,
    j = 0;

  while (i < left.length && j < right.length) {
    const comparison = ascending
      ? left[i].rating - right[j].rating
      : right[j].rating - left[i].rating;

    if (comparison >= 0) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}
