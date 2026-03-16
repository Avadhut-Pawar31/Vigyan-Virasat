import React from 'react';
import DiscoveryCard from './DiscoveryCard.jsx';

export default function DiscoveriesGrid({ discoveries }) {
  return (
    <div className="plants-grid" id="discoveriesGridInner">
      {discoveries.map(discovery => (
        <DiscoveryCard key={discovery.id} plant={discovery} />
      ))}
    </div>
  );
}
