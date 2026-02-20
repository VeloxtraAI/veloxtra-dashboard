'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Car, Package, Calendar, TrendingUp, AlertTriangle, DollarSign, ArrowRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/Loading';
import { useUnits } from '@/hooks/useUnits';
import { useParts } from '@/hooks/useParts';
import { useAppointments } from '@/hooks/useAppointments';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils';

export default function DashboardPage() {
  const { units, isInitialized: unitsLoaded } = useUnits();
  const { parts, isInitialized: partsLoaded } = useParts();
  const { appointments, isInitialized: appointmentsLoaded } = useAppointments();

  const [stats, setStats] = useState({
    totalUnits: 0,
    activeUnits: 0,
    inventoryValue: 0,
    totalParts: 0,
    lowStockParts: 0,
    todayAppointments: 0,
    upcomingAppointments: 0,
  });

  const [recentUnits, setRecentUnits] = useState<typeof units>([]);
  const [lowStockItems, setLowStockItems] = useState<typeof parts>([]);
  const [todayAppts, setTodayAppts] = useState<typeof appointments>([]);

  useEffect(() => {
    if (unitsLoaded && partsLoaded && appointmentsLoaded) {
      // Calculate low stock parts (available <= reorderLevel)
      const lowStock = parts.filter(p => p.available <= p.reorderLevel);

      // Get today's appointments
      const todayDate = new Date().toISOString().split('T')[0];
      const today = appointments.filter(a => a.appointmentDate === todayDate);

      // Get upcoming appointments
      const upcoming = appointments.filter(
        a => a.appointmentDate >= todayDate && (a.status === 'scheduled' || a.status === 'confirmed' || a.status === 'in-progress')
      );

      const activeUnits = units.filter(u => u.status === 'active');
      const inventoryValue = activeUnits.reduce((sum, u) => sum + u.salePrice, 0);

      setStats({
        totalUnits: units.length,
        activeUnits: activeUnits.length,
        inventoryValue,
        totalParts: parts.length,
        lowStockParts: lowStock.length,
        todayAppointments: today.length,
        upcomingAppointments: upcoming.length,
      });

      // Get 5 most recent units
      setRecentUnits(
        [...units]
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, 5)
      );

      // Get up to 5 low stock items
      setLowStockItems(lowStock.slice(0, 5));

      // Get today's appointments sorted by time
      setTodayAppts(
        [...today].sort((a, b) => a.appointmentTime.localeCompare(b.appointmentTime))
      );
    }
  }, [unitsLoaded, partsLoaded, appointmentsLoaded, units, parts, appointments]);

  if (!unitsLoaded || !partsLoaded || !appointmentsLoaded) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Welcome to Veloxtra Dashboard</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Units */}
        <Card className="relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Units</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{stats.totalUnits}</p>
              <p className="mt-1 text-sm text-gray-500">{stats.activeUnits} active</p>
            </div>
            <div className="rounded-lg bg-primary-100 p-3">
              <Car className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </Card>

        {/* Inventory Value */}
        <Card className="relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Inventory Value</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{formatCurrency(stats.inventoryValue)}</p>
              <p className="mt-1 text-sm text-gray-500">Active units</p>
            </div>
            <div className="rounded-lg bg-success-100 p-3">
              <DollarSign className="h-6 w-6 text-success-600" />
            </div>
          </div>
        </Card>

        {/* Low Stock Parts */}
        <Card className="relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Low Stock Parts</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{stats.lowStockParts}</p>
              <p className="mt-1 text-sm text-gray-500">of {stats.totalParts} parts</p>
            </div>
            <div className="rounded-lg bg-warning-100 p-3">
              <AlertTriangle className="h-6 w-6 text-warning-600" />
            </div>
          </div>
        </Card>

        {/* Today's Appointments */}
        <Card className="relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Today's Appointments</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{stats.todayAppointments}</p>
              <p className="mt-1 text-sm text-gray-500">{stats.upcomingAppointments} upcoming</p>
            </div>
            <div className="rounded-lg bg-blue-100 p-3">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Units */}
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Units</h2>
            <Link href="/units">
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {recentUnits.length > 0 ? (
            <div className="space-y-4">
              {recentUnits.map((unit) => (
                <Link
                  key={unit.id}
                  href={`/units/${unit.id}`}
                  className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-3">
                    <div className="rounded-lg bg-primary-100 p-2">
                      <Car className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {unit.year} {unit.make} {unit.model}
                      </p>
                      <p className="text-sm text-gray-500">Stock: {unit.stockNumber}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{formatCurrency(unit.salePrice)}</p>
                    <Badge variant={unit.status}>{unit.status}</Badge>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-gray-500">No units available</p>
          )}
        </Card>

        {/* Low Stock Alert */}
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Low Stock Alert</h2>
            <Link href="/parts">
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {lowStockItems.length > 0 ? (
            <div className="space-y-4">
              {lowStockItems.map((part) => (
                <Link
                  key={part.id}
                  href={`/parts/${part.id}`}
                  className="flex items-center justify-between rounded-lg border border-warning-200 bg-warning-50 p-4 transition-colors hover:bg-warning-100"
                >
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-5 w-5 text-warning-600" />
                    <div>
                      <p className="font-medium text-gray-900">{part.name}</p>
                      <p className="text-sm text-gray-600">Part #: {part.partNumber}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{part.available} available</p>
                    <p className="text-sm text-gray-500">Reorder at {part.reorderLevel}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-gray-200 py-8">
              <div className="text-center">
                <Package className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-500">All parts are well stocked</p>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Today's Appointments */}
      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Today's Appointments</h2>
          <Link href="/appointments">
            <Button variant="ghost" size="sm">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        {todayAppts.length > 0 ? (
          <div className="space-y-4">
            {todayAppts.map((appt) => (
              <Link
                key={appt.id}
                href={`/appointments/${appt.id}`}
                className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary-600">{appt.appointmentTime}</p>
                    <p className="text-xs text-gray-500">{appt.duration} min</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{appt.customer.name}</p>
                    <p className="text-sm text-gray-600">
                      {appt.vehicle.year} {appt.vehicle.make} {appt.vehicle.model}
                    </p>
                    <p className="text-sm text-gray-500">{appt.serviceType.replace('-', ' ')}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={appt.priority}>{appt.priority}</Badge>
                  <Badge variant={appt.status}>{appt.status}</Badge>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-gray-200 py-8">
            <div className="text-center">
              <Calendar className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-2 text-sm text-gray-500">No appointments scheduled for today</p>
            </div>
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      <Card>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/units/new">
            <Button variant="outline" className="w-full">
              <Car className="mr-2 h-4 w-4" />
              Add Unit
            </Button>
          </Link>
          <Link href="/parts/new">
            <Button variant="outline" className="w-full">
              <Package className="mr-2 h-4 w-4" />
              Add Part
            </Button>
          </Link>
          <Link href="/appointments/new">
            <Button variant="outline" className="w-full">
              <Calendar className="mr-2 h-4 w-4" />
              New Appointment
            </Button>
          </Link>
          <Link href="/units">
            <Button variant="outline" className="w-full">
              <TrendingUp className="mr-2 h-4 w-4" />
              View Inventory
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
