import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from './ui/hover-card';
import { HelpCircle } from 'lucide-react';
import { Badge } from './ui/badge';

export function LocationSearchHelp() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <button className="inline-flex items-center gap-1 text-gray-600 hover:text-red-600 transition-colors">
          <HelpCircle className="h-4 w-4" />
          <span className="text-sm">Search Tips</span>
        </button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80" align="start">
        <div className="space-y-3">
          <div>
            <h4 className="mb-2">How to Search</h4>
            <p className="text-sm text-gray-600">
              Enter a city, region, or state to find nearby car meetups.
            </p>
          </div>
          
          <div>
            <p className="text-sm mb-2">Try these searches:</p>
            <div className="flex flex-wrap gap-1">
              <Badge variant="outline" className="text-xs">Los Angeles</Badge>
              <Badge variant="outline" className="text-xs">Gauteng</Badge>
              <Badge variant="outline" className="text-xs">Miami</Badge>
              <Badge variant="outline" className="text-xs">California</Badge>
              <Badge variant="outline" className="text-xs">New York</Badge>
            </div>
          </div>
          
          <div className="border-t pt-2">
            <p className="text-xs text-gray-500">
              💡 <strong>Tip:</strong> Partial matches work! Try "gauteng" or just "LA"
            </p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
