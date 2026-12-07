import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { SearchX, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { doctorApi, queryKeys, type DoctorFilters } from '@/api';
import { Button, Card, Chip, EmptyState, ErrorState, Input, PageHeader, Pagination, SearchInput, Select, SkeletonCards } from '@/components/ui';
import { useListState } from '@/hooks/useListState';
import { cn } from '@/lib/cn';
import { PAGE_SIZE } from '@/lib/constants';
import { DoctorCard } from './DoctorCard';

type Filters = {
  specialization: string;
  minExperience: string;
  minRating: string;
  minFee: string;
  maxFee: string;
  availability: NonNullable<DoctorFilters['availability']>;
  sort: NonNullable<DoctorFilters['sort']>;
};

const initialFilters: Filters = { specialization: '', minExperience: '', minRating: '', minFee: '', maxFee: '', availability: '', sort: 'rating' };

const toNumber = (value: string) => (value === '' ? undefined : Number(value));

const DoctorsPage = () => {
  const list = useListState(initialFilters);
  const [showFilters, setShowFilters] = useState(false);
  const { filters } = list;
  const feeRangeInvalid = filters.minFee !== '' && filters.maxFee !== '' && Number(filters.minFee) > Number(filters.maxFee);
  const activeFilterCount = [filters.minExperience, filters.minRating, filters.minFee, filters.maxFee, filters.availability].filter(Boolean).length;

  const specializations = useQuery({ queryKey: queryKeys.specializations, queryFn: doctorApi.specializations, staleTime: 5 * 60_000 });
  const doctors = useQuery({
    queryKey: [...queryKeys.doctors, 'list', list.params],
    queryFn: () =>
      doctorApi.list({
        page: list.params.page,
        limit: PAGE_SIZE,
        search: list.params.search,
        specialization: filters.specialization,
        availability: filters.availability,
        sort: filters.sort,
        minExperience: toNumber(filters.minExperience),
        minRating: toNumber(filters.minRating),
        minFee: toNumber(filters.minFee),
        maxFee: toNumber(filters.maxFee),
        status: 'active',
      }),
    placeholderData: keepPreviousData,
    enabled: !feeRangeInvalid,
  });

  return (
    <>
      <PageHeader title="Find Doctors" description="Search by name, speciality or symptom and book a live slot." />

      <Card className="mb-6 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <SearchInput value={list.search} onChange={list.setSearch} placeholder="Search by name, specialization or symptom (e.g. fever)" className="sm:max-w-none sm:flex-1" />
          <Select aria-label="Sort doctors" value={filters.sort} onChange={(event) => list.setFilter('sort', event.target.value as Filters['sort'])} wrapperClassName="sm:w-52">
            <option value="rating">Sort: Top rated</option>
            <option value="fee_asc">Sort: Fees low to high</option>
            <option value="fee_desc">Sort: Fees high to low</option>
            <option value="experience">Sort: Most experienced</option>
            <option value="name">Sort: Name A to Z</option>
          </Select>
          <Button variant={showFilters || activeFilterCount > 0 ? 'secondary' : 'outline'} leftIcon={<SlidersHorizontal className="h-4 w-4" />} onClick={() => setShowFilters((current) => !current)} aria-expanded={showFilters}>
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </Button>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          <Chip active={filters.specialization === ''} onClick={() => list.setFilter('specialization', '')}>
            All
          </Chip>
          {specializations.data?.map((specialization) => (
            <Chip key={specialization.id} active={filters.specialization === specialization.name} onClick={() => list.setFilter('specialization', specialization.name)}>
              {specialization.department}
            </Chip>
          ))}
        </div>

        {showFilters && (
          <div className="mt-4 grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-5">
            <Select label="Experience" value={filters.minExperience} onChange={(event) => list.setFilter('minExperience', event.target.value)}>
              <option value="">Any</option>
              <option value="5">5+ years</option>
              <option value="10">10+ years</option>
              <option value="15">15+ years</option>
            </Select>
            <Select label="Rating" value={filters.minRating} onChange={(event) => list.setFilter('minRating', event.target.value)}>
              <option value="">Any</option>
              <option value="4">4.0 and above</option>
              <option value="4.5">4.5 and above</option>
            </Select>
            <Input label="Min fee (₹)" type="number" min={0} inputMode="numeric" placeholder="0" value={filters.minFee} onChange={(event) => list.setFilter('minFee', event.target.value)} error={feeRangeInvalid ? 'Min cannot exceed max' : undefined} />
            <Input label="Max fee (₹)" type="number" min={0} inputMode="numeric" placeholder="Any" value={filters.maxFee} onChange={(event) => list.setFilter('maxFee', event.target.value)} />
            <Select label="Availability" value={filters.availability} onChange={(event) => list.setFilter('availability', event.target.value as Filters['availability'])}>
              <option value="">Any day</option>
              <option value="today">Available today</option>
              <option value="tomorrow">Available tomorrow</option>
            </Select>
            <div className="sm:col-span-2 lg:col-span-5">
              <Button variant="ghost" size="sm" onClick={list.reset}>
                Clear all filters
              </Button>
            </div>
          </div>
        )}
      </Card>

      {doctors.isError && <ErrorState error={doctors.error} onRetry={() => void doctors.refetch()} />}
      {doctors.data?.items.length === 0 && (
        <Card>
          <EmptyState icon={SearchX} title="No doctors found" description="Try a different name, symptom or remove some filters." action={<Button variant="secondary" onClick={list.reset}>Reset search</Button>} />
        </Card>
      )}
      <div className={cn('grid gap-5 sm:grid-cols-2 xl:grid-cols-3', doctors.isPlaceholderData && 'opacity-60 transition-opacity')}>
        {doctors.isPending && !feeRangeInvalid && <SkeletonCards count={6} className="h-64" />}
        {doctors.data?.items.map((doctor) => <DoctorCard key={doctor.id} doctor={doctor} />)}
      </div>
      {doctors.data && <Pagination meta={doctors.data.meta} onPageChange={list.setPage} className="mt-6" />}
    </>
  );
};

export default DoctorsPage;
