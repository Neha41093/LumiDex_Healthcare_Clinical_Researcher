import React from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  Atom,
  Landmark,
  ExternalLink,
  Calendar,
  Building2,
  FlaskConical,
  DollarSign
} from 'lucide-react';
import { FdaRegulatoryRecord, MolecularProfile, NihGrant } from '../types';

interface ExtendedRepositoriesViewProps {
  fdaRecords: FdaRegulatoryRecord[];
  molecularProfiles: MolecularProfile[];
  nihGrants: NihGrant[];
  mode: 'regulatory_molecules' | 'nih_grants' | 'all';
  onOpenDetailModal: (item: any) => void;
}

export const ExtendedRepositoriesView: React.FC<ExtendedRepositoriesViewProps> = ({
  fdaRecords,
  molecularProfiles,
  nihGrants,
  mode,
  onOpenDetailModal
}) => {
  const showRegMol = mode === 'regulatory_molecules' || mode === 'all';
  const showGrants = mode === 'nih_grants' || mode === 'all';

  const hasRegMol = fdaRecords.length > 0 || molecularProfiles.length > 0;
  const hasGrants = nihGrants.length > 0;

  if (mode === 'regulatory_molecules' && !hasRegMol) {
    return (
      <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-500 text-xs">
        No verified openFDA approvals or ChEMBL/PubChem compound records matched this query directly. Try searching a specific drug or molecule name (e.g., semaglutide, pembrolizumab, tirzepatide).
      </div>
    );
  }

  if (mode === 'nih_grants' && !hasGrants) {
    return (
      <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-500 text-xs">
        No active NIH RePORTER grant projects matched all query terms.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* openFDA Regulatory & FAERS Safety Section */}
      {showRegMol && fdaRecords.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>openFDA Regulatory Approvals, Labeling & FAERS Safety</span>
              <span className="text-[11px] font-mono text-slate-500 font-normal">({fdaRecords.length})</span>
            </h3>
            <span className="text-[11px] text-slate-400">Live U.S. FDA openFDA API</span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {fdaRecords.map((rec) => (
              <div
                key={rec.id}
                onClick={() => onOpenDetailModal(rec)}
                className="bg-white rounded-xl border border-slate-200 hover:border-emerald-400 shadow-2xs hover:shadow-xs transition-all p-4 sm:p-5 cursor-pointer space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-900 text-white">
                      {rec.application_number}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                      openFDA Verified
                    </span>
                    {rec.approval_date && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 text-slate-700 border border-slate-200 inline-flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>{rec.approval_date}</span>
                      </span>
                    )}
                    {rec.has_boxed_warning && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-300 inline-flex items-center space-x-1">
                        <AlertTriangle className="w-3 h-3 text-amber-600" />
                        <span>FDA Boxed Warning</span>
                      </span>
                    )}
                  </div>

                  <a
                    href={rec.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-md hover:bg-slate-100 text-blue-600 hover:text-blue-800 self-end sm:self-auto"
                    title="View on Drugs@FDA / DailyMed"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {rec.brand_name}{' '}
                    <span className="font-normal text-slate-500">({rec.generic_name})</span>
                  </h4>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 mt-1">
                    <span className="inline-flex items-center space-x-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      <strong>{rec.sponsor}</strong>
                    </span>
                    {rec.routes.length > 0 && (
                      <>
                        <span>•</span>
                        <span>Route: {rec.routes.join(', ')}</span>
                      </>
                    )}
                    {rec.dosage_forms.length > 0 && (
                      <>
                        <span>•</span>
                        <span>Form: {rec.dosage_forms.join(', ')}</span>
                      </>
                    )}
                  </div>
                </div>

                {rec.pharm_class.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {rec.pharm_class.map((cls, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 text-[11px] font-medium"
                      >
                        {cls}
                      </span>
                    ))}
                  </div>
                )}

                {rec.indications_excerpt && (
                  <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100 leading-relaxed line-clamp-3">
                    <span className="font-semibold text-slate-800">FDA Labeled Indication: </span>
                    {rec.indications_excerpt}
                  </div>
                )}

                {rec.faers_top_reactions.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50/40 border border-amber-200/70 space-y-1.5">
                    <span className="text-[11px] font-semibold text-amber-900 block">
                      FAERS Post-Market Top Reported Adverse Events (MedDRA Counts):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {rec.faers_top_reactions.map((ev) => (
                        <span
                          key={ev.term}
                          className="px-2 py-0.5 rounded bg-white border border-amber-200 text-[11px] text-slate-800 font-mono"
                        >
                          {ev.term}: <strong>{ev.count.toLocaleString()}</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ChEMBL & PubChem Molecular Profiles Section */}
      {showRegMol && molecularProfiles.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <Atom className="w-4 h-4 text-indigo-600" />
              <span>ChEMBL & PubChem Molecular Profiles & Mechanisms</span>
              <span className="text-[11px] font-mono text-slate-500 font-normal">({molecularProfiles.length})</span>
            </h3>
            <span className="text-[11px] text-slate-400">Live EMBL-EBI ChEMBL & NCBI PubChem</span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {molecularProfiles.map((mol) => (
              <div
                key={mol.id}
                onClick={() => onOpenDetailModal(mol)}
                className="bg-white rounded-xl border border-slate-200 hover:border-indigo-400 shadow-2xs hover:shadow-xs transition-all p-4 sm:p-5 cursor-pointer space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {mol.chembl_id && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-indigo-900 text-white">
                        {mol.chembl_id}
                      </span>
                    )}
                    {mol.pubchem_cid && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-sky-50 text-sky-900 border border-sky-200">
                        PubChem CID: {mol.pubchem_cid}
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
                      {mol.molecule_type}
                    </span>
                    {mol.max_phase !== null && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        Max Clinical Phase: {mol.max_phase}
                      </span>
                    )}
                    {mol.first_approval && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-blue-50 text-blue-800 border border-blue-200">
                        First Approved: {mol.first_approval}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-2 self-end sm:self-auto">
                    <a
                      href={mol.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[11px] font-semibold text-indigo-700 hover:underline inline-flex items-center space-x-1"
                    >
                      <span>{mol.chembl_id ? 'ChEMBL' : 'PubChem'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    {mol.pubchem_url && mol.chembl_id && (
                      <a
                        href={mol.pubchem_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-semibold text-sky-700 hover:underline inline-flex items-center space-x-1"
                      >
                        <span>PubChem</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900">
                    {mol.name}
                  </h4>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 mt-1 font-mono">
                    {mol.molecular_formula && <span>Formula: {mol.molecular_formula}</span>}
                    {mol.molecular_weight && (
                      <>
                        {mol.molecular_formula && <span>•</span>}
                        <span>MW: {mol.molecular_weight} g/mol</span>
                      </>
                    )}
                    {mol.atc_classifications.length > 0 && (
                      <>
                        <span>•</span>
                        <span>ATC: {mol.atc_classifications.join(', ')}</span>
                      </>
                    )}
                  </div>
                </div>

                {mol.mechanisms.length > 0 && (
                  <div className="p-3 rounded-lg bg-indigo-50/50 border border-indigo-100 space-y-1">
                    <span className="text-[11px] font-semibold text-indigo-900 block">
                      Verified Mechanisms of Action (ChEMBL):
                    </span>
                    <ul className="space-y-1 text-xs text-slate-800">
                      {mol.mechanisms.map((m, idx) => (
                        <li key={idx} className="flex flex-wrap items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-white border border-indigo-200 font-mono text-[10px] font-bold text-indigo-800">
                            {m.action_type}
                          </span>
                          <span>{m.mechanism_of_action}</span>
                          {m.target_chembl_id && (
                            <span className="text-[10px] font-mono text-slate-500">({m.target_chembl_id})</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {mol.description && (
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    {mol.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* NIH RePORTER Funded Research Grants Section */}
      {showGrants && nihGrants.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <Landmark className="w-4 h-4 text-sky-700" />
              <span>NIH RePORTER Active & Funded Biomedical Grants</span>
              <span className="text-[11px] font-mono text-slate-500 font-normal">({nihGrants.length})</span>
            </h3>
            <span className="text-[11px] text-slate-400">Live NIH RePORTER v2 API</span>
          </div>

          <div className="space-y-3">
            {nihGrants.map((grant) => (
              <div
                key={grant.id}
                onClick={() => onOpenDetailModal(grant)}
                className="bg-white rounded-xl border border-slate-200 hover:border-sky-400 shadow-2xs hover:shadow-xs transition-all p-4 sm:p-5 cursor-pointer space-y-2.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-sky-900 text-white">
                      {grant.id}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-sky-50 text-sky-900 border border-sky-200">
                      {grant.nih_institute}
                    </span>
                    {grant.fiscal_year && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 text-slate-700 border border-slate-200">
                        FY {grant.fiscal_year}
                      </span>
                    )}
                    {grant.award_amount !== null && grant.award_amount > 0 && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 inline-flex items-center space-x-0.5">
                        <DollarSign className="w-3 h-3" />
                        <span>{grant.award_amount.toLocaleString()}</span>
                      </span>
                    )}
                  </div>

                  <a
                    href={grant.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-md hover:bg-slate-100 text-blue-600 hover:text-blue-800 self-end sm:self-auto"
                    title="Open on NIH RePORTER"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                  {grant.title}
                </h4>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                  <span>
                    PI: <strong className="text-slate-800">{grant.principal_investigators}</strong>
                  </span>
                  <span>•</span>
                  <span>{grant.organization}{grant.location ? ` (${grant.location})` : ''}</span>
                  {grant.start_date && grant.end_date && (
                    <>
                      <span>•</span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {grant.start_date} → {grant.end_date}
                      </span>
                    </>
                  )}
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed bg-slate-50/80 p-3 rounded-lg border border-slate-100">
                  {grant.abstract}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
